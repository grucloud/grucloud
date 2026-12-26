import {
  all,
  callProp,
  filter,
  get,
  identity,
  isIn,
  map,
  pick,
  pipe,
  pluck,
  reduce,
  size,
} from "riocuru";

// The examples whose tests are skipped take no time
const hasRun = pipe(get("status"), isIn(["passed", "failed"]));

const byName = callProp("toSorted", (a, b) => a.name.localeCompare(b.name));

// The sort is stable: the examples with the same time stay ordered by name
const slowestFirst = pipe(
  byName,
  callProp("toSorted", (a, b) => b.seconds - a.seconds)
);

const sum = reduce((total, value) => total + value, 0);

const medianOf = all({ values: identity, middle: pipe(size, (n) => n >> 1) });

// [{ name, status, seconds, profile, ... }]
// => { examples, totalSeconds, medianSeconds, durations: [the slowest one first] }
export const toDurations = pipe(
  filter(hasRun),
  slowestFirst,
  map(pick(["name", "seconds", "status", "profile"])),
  all({
    examples: size,
    totalSeconds: pipe(pluck("seconds"), sum),
    medianSeconds: pipe(
      medianOf,
      ({ values, middle }) => values[middle]?.seconds
    ),
    durations: identity,
  })
);
