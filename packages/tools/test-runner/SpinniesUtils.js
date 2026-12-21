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

const handleWaiting = ({
  uri,
  displayText,
  state,
  indent,
  spinnies,
  spinnerMap,
}) => {
  assert(!spinnies.pick(uri), `${uri} already created`);
  spinnerMap.set(uri, { state });
  spinnies.add(uri, {
    text: displayText(state),
    indent,
    color: "yellow",
  });
};

const handleRunning = ({ uri, displayText, state, spinnies }) => {
  assert(spinnies.pick(uri), `spinnies create in running state: ${uri}`);
  spinnies.update(uri, {
    text: displayText(state),
    color: "blue",
    status: "spinning",
  });
};

const handleSpinnerError = ({
  uri,
  displayText,
  state,
  error,
  onError,
  spinnies,
  spinnerMap,
}) => {
  spinnies.fail(uri, {
    text: `${displayText(state).padEnd(30, " ")} ${
      error.Message ?? ""
    } ${error.message ?? ""}`,
  });
  onError({ uri, displayText, state, spinnerMap, spinnies });
};

// Runs the handler with the spinner, when both the spinny and the spinner exist.
const withSpinner = ({ uri, spinnies, spinnerMap, handler }) =>
  pipe(
    () => spinnies.pick(uri),
    when(
      Boolean,
      pipe(() => spinnerMap.get(uri), when(Boolean, handler))
    )
  );

const dispatchStateChange = ({
  spinnies,
  spinnerMap,
  context,
  nextState,
  error,
  indent,
  uri,
  displayText,
  onDone,
  onError,
}) =>
  pipe(
    nextState,
    unless(
      () => process.env.CONTINUOUS_INTEGRATION,
      switchCase(
        eq(identity, "WAITING"),
        pipe(
          () => ({
            uri,
            displayText,
            state: context.state,
            indent,
            spinnies,
            spinnerMap,
          }),
          handleWaiting
        ),
        eq(identity, "RUNNING"),
        pipe(
          () => spinnerMap.get(uri),
          when(
            Boolean,
            pipe(
              () => ({
                uri,
                displayText,
                state: context.state,
                spinnies,
              }),
              handleRunning
            )
          )
        ),
        eq(identity, "DONE"),
        withSpinner({
          uri,
          spinnies,
          spinnerMap,
          handler: pipe(
            ({ state }) => ({ uri, displayText, state, spinnerMap, spinnies }),
            onDone
          ),
        }),
        eq(identity, "ERROR"),
        withSpinner({
          uri,
          spinnies,
          spinnerMap,
          handler: pipe(
            ({ state }) => ({
              uri,
              displayText,
              state,
              error,
              onError,
              spinnies,
              spinnerMap,
            }),
            handleSpinnerError
          ),
        }),
        () => {
          assert(false, `unknown state ${nextState}`);
        }
      )
    )
  );

const onStateChange =
  ({ spinnies, spinnerMap }) =>
  ({ context, previousState, nextState, error = {}, indent }) =>
    pipe(
      tap(() => {
        assert(context, "onStateChange: missing context");
        assert(
          context.displayText,
          "onStateChange: missing context displayText"
        );
        assert(context.uri, "onStateChange: missing context uri");
      }),
      () => ({
        spinnies,
        spinnerMap,
        context,
        nextState,
        error,
        indent,
        uri: context.uri,
        displayText: context.displayText,
        onDone: context.onDone ?? onDoneDefault,
        onError: context.onError ?? onErrorDefault,
      }),
      dispatchStateChange
    )();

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
