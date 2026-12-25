import path from "node:path";
import {
  all,
  and,
  assign,
  eq,
  get,
  isEmpty,
  map,
  not,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
import { killAll, runCommand } from "./runCommand.js";

// The state of a run, shared by its operations:
// {
//   queue: the examples to run, profiles: the ones which work,
//   results, children: the processes which are running, isStopping
// }

const takeNext = ({ state, profile }) =>
  pipe(
    state,
    switchCase(get("isStopping"), undefined, ({ queue }) => queue.shift()),
    when(Boolean, assign({ profile: () => profile }))
  );

const TEST_ENV = { CONTINUOUS_INTEGRATION: "true" };

const runCommandOf = (state) =>
  pipe(
    all({
      command: () => state.command,
      timeout: () => state.timeout,
      children: () => state.children,
      directory: get("directory"),
      log: get("log"),
      env: ({ profile }) => ({ ...TEST_ENV, AWS_PROFILE: profile }),
    }),
    runCommand
  );

const runExample = ({ state, example }) =>
  pipe(
    example,
    tap(state.display.started),
    assign({
      startedAt: () => Date.now(),
      log: ({ name }) => path.join(state.logs, `${name}.log`),
    }),
    assign({ reason: runCommandOf(state) }),
    all({
      name: get("name"),
      directory: get("directory"),
      profile: get("profile"),
      status: switchCase(get("reason"), "failed", "passed"),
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
          pipe(tap(record), () => profile, runWithProfile(state))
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

// The first call waits for the examples which are running: their resources are destroyed at the end.
// The second one kills them.
const stop = (state) =>
  pipe(
    state,
    switchCase(
      get("isStopping"),
      pipe(get("children"), killAll),
      pipe(
        tap(() => {
          state.isStopping = true;
        }),
        ({ children }) => state.display.stopping(children.size)
      )
    )
  );

// createTestRunner({ examples, profiles, command, timeout, logs, checkProfile, display }) => { run, stop }
// checkProfile(profile) returns why the profile does not work, or undefined.
// run() => { results: [{ name, status, reason, profile, seconds, log }], dropped: [{ profile, reason, example }] }
export const createTestRunner = pipe(
  assign({
    queue: ({ examples }) => [...examples],
    profiles: ({ profiles }) => new Set(profiles),
    results: () => [],
    dropped: () => [],
    children: () => new Set(),
    isStopping: () => false,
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
