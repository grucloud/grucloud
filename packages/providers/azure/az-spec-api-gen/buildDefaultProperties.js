import assert from "node:assert";
import {
  all,
  callProp,
  eq,
  filter,
  flatMap,
  flatten,
  get,
  isEmpty,
  map,
  not,
  or,
  pipe,
  switchCase,
  tap,
  values,
} from "riocuru";

import {
  isPreviousProperties,
  isOmit,
  isSwaggerObject,
  buildParentPath,
  findTypesByDiscriminator,
  isKeyExcluded,
  getAllProperties,
} from "./AzureRestApiCommon.js";

const buildDefaultPropertiesObject = ({
  key,
  swagger,
  parentPath,
  accumulator,
}) =>
  pipe(
    all({
      fromAllOf: pipe(
        get("allOf", []),
        map(
          pipe(
            get("properties"),
            buildDefaultProperties({
              swagger,
              parentPath: buildParentPath(key)(parentPath),
              accumulator,
            })
          )
        ),
        flatten
      ),
      fromProperties: pipe(
        get("properties"),

        buildDefaultProperties({
          swagger,
          parentPath: buildParentPath(key)(parentPath),
          accumulator,
        })
      ),
      // fromAditionalProperties: switchCase([
      //   get("additionalProperties"),
      //   pipe([
      //     get("additionalProperties"),
      //     () => [buildParentPath(key)(parentPath)],
      //   ]),
      //   () => [],
      // ]),
    }),
    ({ fromAllOf = [], fromProperties = [], fromAditionalProperties = [] }) => [
      ...fromAllOf,
      ...fromProperties,
      ...fromAditionalProperties,
    ]
  );

export { buildDefaultPropertiesObject };

const buildDefaultPropertiesArray = ({
  key,
  swagger,
  parentPath,
  accumulator,
}) =>
  pipe(
    get("items"),
    tap((items) => {
      assert(items);
    }),
    switchCase(
      isPreviousProperties({ parentPath, key }),
      pipe(() => []),
      isSwaggerObject,
      // array of objects
      buildDefaultPropertiesObject({
        key: `${key}[]`,
        swagger,
        parentPath,
        accumulator,
      }),
      // array of simple types
      pipe(() => [])
    )
  );

const buildDefaultPropertiesEnum = ({
  key,
  swagger,
  parentPath,
  accumulator,
}) =>
  pipe(
    all({
      fromBase: pipe(
        pipe(
          getAllProperties,
          buildDefaultProperties({
            swagger,
            parentPath: buildParentPath(key)(parentPath),
            accumulator,
          })
        )
      ),
      fromEnums: pipe(
        findTypesByDiscriminator({ swagger }),
        flatMap(
          pipe(
            getAllProperties,
            buildDefaultProperties({
              swagger,
              parentPath: buildParentPath(key)(parentPath),
              accumulator,
            })
          )
        )
      ),
    }),
    ({ fromBase, fromEnums }) => [...fromBase, ...fromEnums]
  );

const buildDefaultProperties =
  ({ swagger, parentPath = [], accumulator = [] }) =>
  (properties = {}) =>
    pipe(
      tap((params) => {
        assert(swagger);
        //console.log("parentPath", parentPath.join("."));
      }),
      () => properties,
      map.entries(([key, obj]) => [
        key,
        pipe(
          () => obj,
          switchCase(
            isKeyExcluded({ key }),
            pipe(() => undefined),
            // loop detection
            isPreviousProperties({ parentPath, key }),
            pipe(() => undefined),
            // is omit ?
            or(isOmit({ key, obj })),
            pipe(() => []),
            // default ?
            pipe(callProp("hasOwnProperty", "default")),
            pipe(get("default"), (defaultValue) => [
              [[...parentPath, key], defaultValue],
            ]),
            // is Array ?
            pipe(get("items")),
            buildDefaultPropertiesArray({
              key,
              swagger,
              parentPath,
              accumulator,
            }),
            //discriminator
            //TODO
            pipe(get("discriminator")),
            buildDefaultPropertiesEnum({
              key,
              swagger,
              parentPath,
              accumulator,
            }),
            // is Object
            isSwaggerObject,
            buildDefaultPropertiesObject({
              key,
              swagger,
              parentPath,
              accumulator,
            }),
            pipe(() => [])
          )
        )(),
      ]),
      values,
      filter(not(isEmpty)),
      flatten,
      (results) => [...accumulator, ...results]
    )();

export { buildDefaultProperties };
