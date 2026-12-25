import { all, append, get, gt, pick, pipe, switchCase, tap } from "riocuru";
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

const failedText = ({ reason, ...result }) =>
  `${passedText(result)}: ${reason}`;

const droppedText = ({ profile, reason, name }) =>
  `${profile} no longer works: ${reason}. Another profile takes ${name}`;

const stoppingText = (count) =>
  `Stopping, ${count} examples are still running. Ctrl+C again to kill them, their resources would stay on AWS`;

// One line for each change, when the output is not a terminal
const createLines = () => ({
  started: (example) => console.log(`- ${titleOf(example)}`),
  finished: switchCase(
    get("reason"),
    (result) => console.log(`✖ ${failedText(result)}`),
    (result) => console.log(`✓ ${passedText(result)}`)
  ),
  dropped: (result) => console.log(`! ${droppedText(result)}`),
  stopping: (count) => console.log(stoppingText(count)),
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

const showStopping = (state) =>
  pipe(all({ name: () => "stopping", text: stoppingText }), showError(state));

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
      stopping: showStopping,
      end: get("spinnies.stopAll"),
    })
  );

export const createDisplay = switchCase(
  () => process.stderr.isTTY,
  createAnimation,
  createLines
);
