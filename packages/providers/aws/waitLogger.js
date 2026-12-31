import {
  assign,
  get,
  isEmpty,
  lte,
  pick,
  pipe,
  prepend,
  switchCase,
  tap,
} from "riocuru";

const MINUTE = 60e3;

const formatState = pipe(
  (live = {}) => live,
  pick(["State", "ServiceState", "Status", "status", "state", "LastError"]),
  switchCase(isEmpty, "", pipe(JSON.stringify, prepend(" ")))
);

const elapsedSince = (time) => Date.now() - time;

const toSeconds = (duration) => Math.round(duration / 1e3);

// lte(MINUTE): MINUTE <= the elapsed time
const isMinuteOver = pipe(get("shownAt"), elapsedSince, lte(MINUTE));

const startWait = () => ({ startedAt: Date.now(), shownAt: Date.now() });

const showInfo = ({ wait, logger }) =>
  pipe(
    tap(() => {
      wait.shownAt = Date.now();
    }),
    logger.info
  );

// Logs the state of a resource each time it is checked, while waiting for it.
// The tests only show the info level: they get one line a minute.
// createWaitLogger({ title, logger }) => (live) => live
export const createWaitLogger = pipe(
  assign({ wait: startWait }),
  ({ title, logger, wait }) =>
    tap(
      pipe(
        formatState,
        (state) =>
          `${title}, waiting for ${toSeconds(
            elapsedSince(wait.startedAt)
          )}s${state}`,
        switchCase(
          () => isMinuteOver(wait),
          showInfo({ wait, logger }),
          logger.debug
        )
      )
    )
);
