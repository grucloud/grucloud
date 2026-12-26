import path from "node:path";
import {
  all,
  and,
  assign,
  defaultsDeep,
  eq,
  get,
  isEmpty,
  map,
  not,
  objOf,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
import { isSkipped } from "./log.js";
import { killAll, runCommand } from "./runCommand.js";

// The state of a run, shared by its operations:
// {
//   queue: the examples to run, profiles: the ones which work,
//   results, isStopping, isAbandoned,
//   children: the commands which are running, cleanups: the ones which destroy resources
// }

const takeNext = ({ state, profile }) =>
  pipe(
    state,
    switchCase(get("isStopping"), undefined, ({ queue }) => queue.shift()),
    when(Boolean, assign({ profile: () => profile }))
  );

// An empty GRUCLOUD_ROLE_WEB_IDENTITY_ARN takes precedence over the env files of
// the example: gc would use this role instead of the profile.
const TEST_ENV = {
  CONTINUOUS_INTEGRATION: "true",
  GRUCLOUD_ROLE_WEB_IDENTITY_ARN: "",
};

const toProfileEnv = objOf("AWS_PROFILE");

const runIn = ({ command, timeout, children, toEnv }) =>
  pipe(
    all({
      command: () => command,
      timeout: () => timeout,
      children: () => children,
      directory: get("directory"),
      log: get("log"),
      env: ({ profile }) => ({ ...TEST_ENV, ...toEnv(profile) }),
    }),
    runCommand
  );

const toStatus = switchCase(
  get("reason"),
  "failed",
  pipe(get("log"), isSkipped),
  "skipped",
  "passed"
);

const runExample = ({ state, example }) =>
  pipe(
    example,
    tap(state.display.started),
    assign({
      startedAt: () => Date.now(),
      log: ({ name }) => path.join(state.logs, `${name}.log`),
    }),
    assign({ reason: runIn(state) }),
    all({
      name: get("name"),
      directory: get("directory"),
      profile: get("profile"),
      status: toStatus,
      reason: get("reason"),
      log: get("log"),
      seconds: ({ startedAt }) => Math.round((Date.now() - startedAt) / 1000),
    })
  );

// A failure may come from the profile: its keys expired, or were revoked.
const checkAfterFailure = ({ state, result }) =>
  pipe(
    result,
    switchCase(
      and(
        eq(get("status"), "failed"),
        not(() => state.isStopping)
      ),
      pipe(get("profile"), state.checkProfile),
      undefined
    )
  );

const toCleanup = ({ state, result: { name, directory, profile } }) => ({
  directory,
  profile,
  log: path.join(state.logs, `${name}.cleanup.log`),
});

const runCleanup = ({ state, ...input }) =>
  pipe(
    { state, ...input },
    tap(({ result }) => state.display.cleaning(result)),
    toCleanup,
    assign({
      reason: runIn({
        command: state.cleanup,
        timeout: state.timeout,
        children: state.cleanups,
        toEnv: state.toEnv,
      }),
    }),
    all({
      status: switchCase(get("reason"), "failed", "done"),
      reason: get("reason"),
      log: get("log"),
    })
  );

const skipCleanup = () => ({ status: "failed", reason: "skipped" });

// Destroys what the example left in the account, before the next one uses it.
const cleanUp = when(
  and(get("state.cleanup"), eq(get("result.status"), "failed")),
  assign({
    result: pipe(
      assign({
        cleanup: switchCase(get("state.isAbandoned"), skipCleanup, runCleanup),
      }),
      ({ result, cleanup }) => ({ ...result, cleanup })
    ),
  })
);

const mustRenew = and(
  get("state.renewProfile"),
  eq(get("result.cleanup.status"), "failed"),
  not(get("state.isStopping")),
  not(pipe(get("state.queue"), isEmpty))
);

const stopUsing = ({ state, result: { name, profile }, reason }) => {
  state.profiles.delete(profile);
  state.dropped.push({ profile, reason, example: name });
};

// What the cleanup left would make the next examples fail: they get a new account, when it is possible.
const renew = tap.if(
  mustRenew,
  pipe(
    assign({
      reason: ({ state, result }) => state.renewProfile(result.profile),
    }),
    tap.if(get("reason"), stopUsing)
  )
);

// The example goes back to the queue, for another profile.
const dropProfile = ({ state, example, result, profileError }) => {
  state.profiles.delete(result.profile);
  state.queue.unshift(example);
  state.dropped.push({
    profile: result.profile,
    reason: profileError,
    example: result.name,
  });
  state.display.dropped({ ...result, reason: profileError });
};

const record = ({ state, result }) => {
  state.results.push(result);
  state.display.finished(result);
};

const isUsed =
  ({ profiles }) =>
  (profile) =>
    profiles.has(profile);

// Runs the examples one by one, until there are none left or the profile stops working.
const runWithProfile = (state) => (profile) =>
  pipe(
    { state, profile },
    takeNext,
    when(Boolean, (example) =>
      pipe(
        { state, example },
        assign({ result: runExample }),
        assign({ profileError: checkAfterFailure }),
        switchCase(
          get("profileError"),
          dropProfile,
          pipe(
            cleanUp,
            tap(record),
            renew,
            () => profile,
            when(isUsed(state), runWithProfile(state))
          )
        )
      )
    )
  );

// The other profiles may be done when an example comes back to the queue: they start again.
const runQueue = (state) =>
  pipe(
    [...state.profiles],
    map(runWithProfile(state)),
    () => state,
    when(
      and(
        not(get("isStopping")),
        not(pipe(get("queue"), isEmpty)),
        get("profiles.size")
      ),
      runQueue
    )
  );

const toNotRun = all({
  name: get("name"),
  directory: get("directory"),
  status: () => "not run",
});

const toResults = pipe(
  assign({ notRun: pipe(get("queue"), map(toNotRun)) }),
  ({ results, notRun }) => [...results, ...notRun]
);

// The examples which are running go on: they destroy their resources at the end.
const waitForExamples = (state) => {
  state.isStopping = true;
  state.display.stopping({
    count: state.children.size + state.cleanups.size,
    hasCleanup: Boolean(state.cleanup),
  });
};

// Each command which is killed is a failure: its resources are destroyed.
const killExamples = pipe(
  tap((state) => {
    state.isKilling = true;
  }),
  tap(pipe(get("children"), killAll)),
  tap.if(get("cleanup"), ({ display }) => display.killing())
);

const abandon = (state) => {
  state.isAbandoned = true;
  killAll(state.children);
  killAll(state.cleanups);
};

// Called for each Ctrl+C
const stop = switchCase(
  get("isKilling"),
  abandon,
  get("isStopping"),
  killExamples,
  waitForExamples
);

// createTestRunner({ examples, profiles, command, cleanup, timeout, logs, checkProfile, renewProfile, toEnv, display }) => { run, stop }
// toEnv(profile) returns the environment variables which select the profile, AWS_PROFILE by default.
// cleanup is the command to run after a failure, if any.
// checkProfile(profile) returns why the profile does not work, or undefined.
// renewProfile(profile), if any, deletes all the resources of the profile after a cleanup which fails.
// It returns why it did not work, or undefined.
// run() => { results: [{ name, status, reason, profile, seconds, log, cleanup: { status, reason, log } }], dropped: [{ profile, reason, example }] }
export const createTestRunner = pipe(
  defaultsDeep({ toEnv: toProfileEnv }),
  assign({
    queue: ({ examples }) => [...examples],
    profiles: ({ profiles }) => new Set(profiles),
    results: () => [],
    dropped: () => [],
    children: () => new Set(),
    cleanups: () => new Set(),
    isStopping: () => false,
    isKilling: () => false,
    isAbandoned: () => false,
  }),
  all({
    run: (state) => () =>
      pipe(
        state,
        runQueue,
        all({ results: toResults, dropped: get("dropped") })
      ),
    stop: (state) => () => stop(state),
  })
);
