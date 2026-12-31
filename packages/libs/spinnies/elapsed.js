import { append, assign, eq, get, gt, pipe, switchCase, when } from "riocuru";

// Tells how long a spinner has been running.

const MINUTE = 60;
const HOUR = 60 * MINUTE;

// Below, the time would only make the short steps harder to read.
const MIN_SECONDS = 30;

const formatSeconds = append("s");

const formatMinutes = (seconds) =>
  `${Math.floor(seconds / MINUTE)}m ${seconds % MINUTE}s`;

const formatHours = (seconds) =>
  `${Math.floor(seconds / HOUR)}h ${Math.floor((seconds % HOUR) / MINUTE)}m`;

// 45 => "45s", 100 => "1m 40s", 3900 => "1h 5m"
const formatDuration = switchCase(
  gt(MINUTE),
  formatSeconds,
  gt(HOUR),
  formatMinutes,
  formatHours
);

const elapsedText = switchCase(
  gt(MIN_SECONDS),
  "",
  pipe(formatDuration, (duration) => ` (${duration})`)
);

const secondsSince = (startedAt) => Math.floor((Date.now() - startedAt) / 1000);

// Adds the time to the text of a running spinner.
export const appendElapsed = when(
  eq(get("status"), "spinning"),
  assign({
    text: ({ text, startedAt }) =>
      pipe(startedAt, secondsSince, elapsedText, (elapsed) => text + elapsed),
  })
);
