import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, filter, map, eq, or, get, flatMap, not, fork, switchCase } =
  rubico;
import rubicoX from "rubico/x/index.js";
const { isEmpty, flatten, values } = rubicoX;

import {
  isPreviousProperties,
  isOmit,
  isSwaggerObject,
  buildParentPath,
  findTypesByDiscriminator,
  getAllProperties,
  isKeyExcluded,
} from "./AzureRestApiCommon.js";

const buildOmitPropertiesObject = ({ key, swagger, parentPath, accumulator }) =>
  pipe([
    tap((params) => {
      assert(true);
    }),
    getAllProperties,
    // fork({
    //   fromAllOf: pipe([
    //     get("allOf", []),
    //     map(
    //       pipe([
    //         get("properties"),
    //         buildOmitProperties({
    //           swagger,
    //           parentPath: buildParentPath(key)(parentPath),
    //           accumulator,
    //         }),
    //       ])
    //     ),
    //     flatten,
    //   ]),
    //   fromProperties: pipe([
    //     get("properties"),
    //     tap((params) => {
    //       assert(true);
    //     }),
    //     buildOmitProperties({
    //       swagger,
    //       parentPath: buildParentPath(key)(parentPath),
    //       accumulator,
    //     }),
    //   ]),
    //   // fromAditionalProperties: switchCase([
    //   //   get("additionalProperties"),
    //   //   pipe([
    //   //     get("additionalProperties"),
    //   //     () => [buildParentPath(key)(parentPath)],
    //   //   ]),
    //   //   () => [],
    //   // ]),
    // }),
    // ({ fromAllOf = [], fromProperties = [], fromAditionalProperties = [] }) => [
    //   ...fromAllOf,
    //   ...fromProperties,
    //   ...fromAditionalProperties,
    // ],
    buildOmitProperties({
      swagger,
      parentPath: buildParentPath(key)(parentPath),
      accumulator,
    }),
    tap((params) => {
      assert(true);
    }),
  ]);

export { buildOmitPropertiesObject };

const buildOmitPropertiesArray = ({ key, swagger, parentPath, accumulator }) =>
  pipe([
    get("items"),
    tap((items) => {
      assert(items);
    }),
    switchCase([
      isSwaggerObject,
      // array of objects
      buildOmitPropertiesObject({
        key: `${key}[]`,
        swagger,
        parentPath,
        accumulator,
      }),
      // array of simple types
      pipe([() => []]),
    ]),
  ]);

const buildOmitPropertiesEnum = ({ key, swagger, parentPath, accumulator }) =>
  pipe([
    fork({
      fromBase: pipe([
        pipe([
          getAllProperties,
          buildOmitProperties({
            swagger,
            parentPath: buildParentPath(key)(parentPath),
            accumulator,
          }),
        ]),
      ]),
      fromEnums: pipe([
        findTypesByDiscriminator({ swagger }),
        flatMap(
          pipe([
            getAllProperties,
            buildOmitProperties({
              swagger,
              parentPath: buildParentPath(key)(parentPath),
              accumulator,
            }),
          ])
        ),
      ]),
    }),
    ({ fromBase, fromEnums }) => [...fromBase, ...fromEnums],
  ]);

const buildOmitProperties =
  ({ swagger, parentPath = [], accumulator = [] }) =>
  (properties = {}) =>
    pipe([
      tap((params) => {
        assert(swagger);
      }),
      () => properties,
      map.entries(([key, obj]) => [
        key,
        pipe([
          () => obj,
          switchCase([
            isKeyExcluded({ key }),
            pipe([
              tap((params) => {
                assert(true);
              }),
              () => undefined,
            ]),
            // loop detection
            isPreviousProperties({ parentPath, key }),
            pipe([
              tap((params) => {
                assert(true);
              }),
              () => undefined,
            ]),
            // omit ?
            or([isOmit({ key, obj }) /*, get("x-ms-mutability")*/]),
            pipe([
              tap((params) => {
                assert(true);
              }),
              () => [[...parentPath, key]],
            ]),
            // is Array ?
            pipe([get("items")]),
            buildOmitPropertiesArray({ key, swagger, parentPath, accumulator }),
            //discriminator
            //TODO
            pipe([get("discriminator")]),
            buildOmitPropertiesEnum({ key, swagger, parentPath, accumulator }),
            // is Object
            isSwaggerObject,
            buildOmitPropertiesObject({
              key,
              swagger,
              parentPath,
              accumulator,
            }),
            pipe([
              tap((params) => {
                assert(true);
              }),
              () => [],
            ]),
          ]),
        ])(),
      ]),
      values,
      filter(not(isEmpty)),
      flatten,
      (results) => [...accumulator, ...results],
    ])();

export { buildOmitProperties };
