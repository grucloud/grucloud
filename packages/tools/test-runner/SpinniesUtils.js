import assert from "node:assert";
import { all, assign, eq, pipe, switchCase, tap, unless, when } from "riocuru";
import { createSpinnies as createSpinners } from "@grucloud/spinnies";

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
  assert(!spinnies.get(uri), `${uri} already created`);
  spinnerMap.set(uri, { state });
  spinnies.add({
    name: uri,
    text: displayText(state),
    indent,
    color: "yellow",
  });
};

const handleRunning = ({ uri, displayText, state, spinnies }) => {
  assert(spinnies.get(uri), `spinnies create in running state: ${uri}`);
  spinnies.update({
    name: uri,
    text: displayText(state),
    color: "blue",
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
  spinnies.fail({
    name: uri,
    text: `${displayText(state).padEnd(30, " ")} ${error.Message ?? ""} ${
      error.message ?? ""
    }`,
  });
  onError({ uri, displayText, state, spinnerMap, spinnies });
};

// Runs the handler with the spinner, when both the spinny and the spinner exist.
const withSpinner = ({ uri, spinnies, spinnerMap, handler }) =>
  pipe(
    () => spinnies.get(uri),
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
        eq("WAITING"),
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
        eq("RUNNING"),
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
        eq("DONE"),
        withSpinner({
          uri,
          spinnies,
          spinnerMap,
          handler: pipe(
            ({ state }) => ({ uri, displayText, state, spinnerMap, spinnies }),
            onDone
          ),
        }),
        eq("ERROR"),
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
  all({
    spinnies: () => createSpinners(),
    spinnerMap: () => new Map(),
  }),
  assign({
    onStateChange,
  })
);
