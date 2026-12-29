import { callProp, compose, filterOut, map, when } from "riocuru";

export const formatDates = map.deep(
  when((value) => value instanceof Date, callProp("toUTCString"))
);

export const deepReject = (predicate) =>
  compose(
    formatDates,
    filterOut.deep((value, key) => predicate([key, value]))
  );
