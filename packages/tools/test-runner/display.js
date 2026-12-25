import {
  all,
  append,
  eq,
  get,
  gt,
  not,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { createSpinnies } from "@grucloud/spinnies";

const MINUTE = 60;

export const formatSeconds = switchCase(
  gt(MINUTE),
  append("s"),
  (seconds) => `${Math.floor(seconds / MINUTE)}m ${seconds % MINUTE}s`
);

const titleOf = ({ name, profile }) => `${name} [${profile}]`;

const passedText = ({ seconds, ...result }) =>
  `${titleOf(result)} ${formatSeconds(seconds)}`;

// What became of the resources of an example which failed
export const cleanupText = switchCase(
  not(get("cleanup")),
  "",
  eq(get("cleanup.status"), "done"),
  ", resources destroyed",
  ({ cleanup }) => `, resources not destroyed: ${cleanup.reason}`
);

const failedText = ({ reason, ...result }) =>
  `${passedText(result)}: ${reason}${cleanupText(result)}`;

const droppedText = ({ profile, reason, name }) =>
  `${profile} no longer works: ${reason}. Another profile takes ${name}`;

const cleaningText = (result) =>
  `${titleOf(result)} failed: ${result.reason}. Destroying its resources`;

const stoppingText = pipe(
  all({
    count: get("count"),
    consequence: switchCase(
      get("hasCleanup"),
      "and destroy their resources",
      "their resources would stay on AWS"
    ),
  }),
  ({ count, consequence }) =>
    `Stopping, ${count} examples are still running. Ctrl+C again to kill them, ${consequence}`
);

const KILLING_TEXT =
  "Killing the examples and destroying their resources. Ctrl+C again to leave them on AWS";

// One line for each change, when the output is not a terminal
const createLines = () => ({
  started: (example) => console.log(`- ${titleOf(example)}`),
  finished: switchCase(
    get("reason"),
    (result) => console.log(`✖ ${failedText(result)}`),
    eq(get("status"), "skipped"),
    (result) => console.log(`- ${titleOf(result)} skipped`),
    (result) => console.log(`✓ ${passedText(result)}`)
  ),
  dropped: (result) => console.log(`! ${droppedText(result)}`),
  cleaning: (result) => console.log(`- ${cleaningText(result)}`),
  stopping: pipe(stoppingText, tap(console.log)),
  killing: () => console.log(KILLING_TEXT),
  end: () => undefined,
});

const SUMMARY = "summary";

// The animation shows the examples which are running, the failures, and the progress.
// Its state: { spinnies, total, done, failed }

const showProgress = ({ spinnies, total, done, failed }) =>
  spinnies.update({
    name: SUMMARY,
    text: `${done}/${total} examples, ${failed} failed`,
  });

const showStarted = (state) =>
  pipe(
    all({ name: get("name"), text: titleOf }),
    tap(state.spinnies.add),
    state.spinnies.update,
    () => showProgress(state)
  );

const showFailure = (state) =>
  pipe(
    tap(() => {
      state.failed += 1;
    }),
    all({ name: get("name"), text: failedText }),
    state.spinnies.fail
  );

const showFinished = (state) =>
  pipe(
    tap(() => {
      state.done += 1;
    }),
    switchCase(
      get("reason"),
      showFailure(state),
      pipe(get("name"), state.spinnies.remove)
    ),
    () => showProgress(state)
  );

const showError = ({ spinnies }) =>
  pipe(tap(spinnies.add), pick(["name"]), spinnies.fail);

const showDropped = (state) =>
  pipe(
    tap(pipe(get("name"), state.spinnies.remove)),
    all({ name: get("profile"), text: droppedText }),
    showError(state)
  );

const showCleaning = ({ spinnies }) =>
  pipe(all({ name: get("name"), text: cleaningText }), spinnies.update);

const showStopping = (state) =>
  pipe(all({ name: () => "stopping", text: stoppingText }), showError(state));

const showKilling = (state) => () =>
  pipe({ name: "killing", text: KILLING_TEXT }, showError(state));

const createAnimation = (total) =>
  pipe(
    // The runner handles Ctrl+C itself.
    { signals: [] },
    createSpinnies,
    (spinnies) => ({ spinnies, total, done: 0, failed: 0 }),
    tap(({ spinnies }) =>
      spinnies.add({ name: SUMMARY, text: `0/${total} examples` })
    ),
    all({
      started: showStarted,
      finished: showFinished,
      dropped: showDropped,
      cleaning: showCleaning,
      stopping: showStopping,
      killing: showKilling,
      end: get("spinnies.stopAll"),
    })
  );

export const createDisplay = switchCase(
  () => process.stderr.isTTY,
  createAnimation,
  createLines
);
