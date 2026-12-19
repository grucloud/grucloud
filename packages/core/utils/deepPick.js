import {
  callProp,
  defaultsDeep,
  get,
  identity,
  includes,
  isEmpty,
  map,
  not,
  or,
  pick,
  pipe,
  reduce,
  switchCase,
  unless,
  when,
} from "riocuru";
const removeKeyBracket = callProp("replace", "[]", "");
const hasKeyBracket = includes("[]");

const deepPickByPath =
  ([firstKey, ...remainingKeys]) =>
  (source) =>
    pipe(
      () => source,
      switchCase(
        isEmpty,
        identity,
        () => hasKeyBracket(firstKey),
        // Deal with array
        pipe(
          get(removeKeyBracket(firstKey)),
          switchCase(
            isEmpty,
            () => ({}),
            pipe(map(pipe(deepPickByPath(remainingKeys))), (results) => ({
              [removeKeyBracket(firstKey)]: results,
            }))
          )
        ),
        // No array
        pipe(
          pick([firstKey]),
          when(
            not(() => isEmpty(remainingKeys)),
            // has remaining keys
            pipe(
              get(firstKey),
              deepPickByPath(remainingKeys),
              switchCase(
                isEmpty,
                () => ({}),
                (objNested) => ({ [firstKey]: objNested })
              )
            )
          )
        )
      )
    )();

const deepPick = (paths) => (source) =>
  pipe(
    () => source,
    unless(
      or(isEmpty, () => paths == undefined),
      pipe(
        () => paths,
        reduce(
          (acc, path) =>
            pipe(
              () => source,
              deepPickByPath(pipe(() => path, callProp("split", "."))()),
              (obj) => pipe(() => acc, defaultsDeep(obj))()
            )(),
          {}
        )
      )
    )
  )();

export { deepPickByPath, deepPick };
