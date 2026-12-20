import assert from "node:assert";
import {
  assign,
  eq,
  identity,
  pipe,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import Spinnies from "spinnies";

const onDoneDefault = ({ uri, displayText, spinnies, spinnerMap }) => {
  assert(uri);
  assert(spinnies);
  assert(spinnerMap);
  assert(displayText);

  spinnies.remove(uri);
  spinnerMap.delete(uri);
};

const onErrorDefault = ({ uri, spinnerMap }) => {
  assert(uri);
  assert(spinnerMap);
  spinnerMap.delete(uri);
};

const onStateChange =
  ({ spinnies, spinnerMap }) =>
  ({ context, previousState, nextState, error = {}, indent }) => {
    assert(context, "onStateChange: missing context");

    const {
      uri,
      displayText,
      onDone = onDoneDefault,
      onError = onErrorDefault,
    } = context;

    assert(displayText, "onStateChange: missing context displayText");
    assert(uri, "onStateChange: missing context uri");

    const getSpinner = () => spinnerMap.get(uri);
    const getSpinny = () => spinnies.pick(uri);

    const onWaiting = () => {
      assert(!getSpinny(), `${uri} already created`);
      spinnerMap.set(uri, { state: context.state });
      spinnies.add(uri, {
        text: displayText(context.state),
        indent,
        color: "yellow",
      });
    };

    const onRunning = () => {
      assert(getSpinny(), `spinnies create in running state: ${uri}`);
      spinnies.update(uri, {
        text: displayText(context.state),
        color: "blue",
        status: "spinning",
      });
    };

    const onSpinnerDone = ({ state }) =>
      onDone({ uri, displayText, state, spinnerMap, spinnies });

    const onSpinnerError = ({ state }) => {
      //assert(error, `should have set the error, id: ${uri}`);
      const textWithError = `${displayText(state).padEnd(30, " ")} ${
        error.Message ?? ""
      } ${error.message ?? ""}`;

      spinnies.fail(uri, { text: textWithError });
      onError({ uri, displayText, state, spinnerMap, spinnies });
    };

    // Runs the handler with the spinner, when both the spinny and the spinner exist.
    const withSpinner = (handler) =>
      pipe(getSpinny, when(Boolean, pipe(getSpinner, when(Boolean, handler))));

    pipe(
      nextState,
      unless(
        () => process.env.CONTINUOUS_INTEGRATION,
        switchCase(
          eq(identity, "WAITING"),
          onWaiting,
          eq(identity, "RUNNING"),
          pipe(getSpinner, when(Boolean, onRunning)),
          eq(identity, "DONE"),
          withSpinner(onSpinnerDone),
          eq(identity, "ERROR"),
          withSpinner(onSpinnerError),
          () => {
            assert(false, `unknown state ${nextState}`);
          }
        )
      )
    );
  };

export const createSpinnies = pipe(
  () => ({
    spinnies: new Spinnies({
      spinner: {
        interval: 300,
        frames: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
      },
    }),
    spinnerMap: new Map(),
  }),
  assign({
    onStateChange,
  })
);
