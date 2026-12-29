import { isEmpty, or, pick, unless } from "riocuru";

// An absent selection means that the provider accepts all properties.
export const deepPick = (paths) =>
  unless(
    or(isEmpty, () => paths == null),
    pick(paths ?? [])
  );

export const deepPickByPath = (path) => deepPick([path]);
