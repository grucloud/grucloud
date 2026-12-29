import {
  eq,
  get,
  includes,
  isEmpty,
  map,
  omit,
  pipe,
  reduce,
  set,
  switchCase,
  unless,
  when,
  replace,
  split,
} from "riocuru";
const removeKeyBracket = pipe(replace("[]", ""));
const hasKeyBracket = pipe(includes("[]"));

const deepOmitDefaultByPath =
  ([[firstKey, ...remainingKeys], defaultValue]) =>
  (source = {}) =>
    pipe(
      () => source,
      switchCase(
        () => isEmpty(remainingKeys),
        // No more remaining keys
        when(eq(get(firstKey), defaultValue), omit([firstKey])),
        // More remaining keys
        switchCase(
          () => hasKeyBracket(firstKey),
          // Is array
          pipe(
            get(removeKeyBracket(firstKey)),
            switchCase(
              isEmpty,
              // no key
              pipe(() => source),
              // has key
              pipe(
                map(pipe(deepOmitDefaultByPath([remainingKeys, defaultValue]))),
                (childObj) =>
                  pipe(
                    () => source,
                    unless(
                      () => isEmpty(childObj),
                      set(removeKeyBracket(firstKey), childObj)
                    )
                  )()
              )
            )
          ),
          // No array
          pipe(
            get(firstKey),
            deepOmitDefaultByPath([remainingKeys, defaultValue]),
            (childObj) =>
              pipe(
                () => source,
                unless(() => isEmpty(childObj), set(firstKey, childObj))
              )()
          )
        )
      )
    )();

export const deepOmitDefaults = (defaultValues) => (source) =>
  pipe(
    () => defaultValues,
    switchCase(
      isEmpty,
      () => source,
      reduce(
        (acc, item) =>
          pipe(
            () => acc,
            deepOmitDefaultByPath(
              pipe(
                () => item,
                ([path, defaultValue]) =>
                  pipe(
                    () => path,
                    split("."),
                    (keys) => [keys, defaultValue]
                  )()
              )()
            )
          )(),
        source
      )
    )
  )();

export { deepOmitDefaultByPath };
