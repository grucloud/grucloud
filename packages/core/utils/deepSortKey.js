import { sortKeys } from "riocuru";

export const deepSortKey = ({ keysExclude } = {}) =>
  sortKeys.deep({ exclude: keysExclude });
