import { isEmpty, isNil, or, pick, unless } from "riocuru";

// An absent selection means that the provider accepts all properties.
export const deepPick = (paths) =>
  unless(
    or(isEmpty, () => isNil(paths)),
    pick(paths ?? [])
  );

export const deepPickByPath = (path) => deepPick([path]);
