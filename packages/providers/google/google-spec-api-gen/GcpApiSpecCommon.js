import assert from "node:assert";
import rubico from "rubico";
const { pipe, or, get, not, and, tap, reduce, flatMap, filter, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { includes, callProp, append, unless, isEmpty, defaultsDeep, find } =
  rubicoX;

export const isSwaggerObject = pipe([
  tap((params) => {
    assert(true);
  }),
  or([get("properties"), get("allOf"), get("additionalProperties")]),
]);

export const isKeyExcluded = ({ key }) =>
  pipe([
    tap(() => {
      assert(key);
    }),
    () => [],
    includes(key),
  ]);

export const getAllProperties = ({ allOf = [], properties = {} }) =>
  pipe([
    () => allOf,
    tap((params) => {
      assert(properties);
    }),
    reduce((acc, value) => ({ ...acc, ...value.properties }), {}),
    defaultsDeep(properties),
  ])();

export const buildParentPath = (key) =>
  pipe([
    unless(() => isEmpty(key), append(key)),
    tap((params) => {
      assert(true);
    }),
  ]);

export const isPreviousProperties = ({ parentPath, key }) =>
  pipe([
    tap((params) => {
      //console.log("isPreviousProperties", key, parentPath);
    }),
    or([
      and([
        () => key != "properties",
        pipe([() => parentPath, find(includes(key))]),
      ]),
    ]),
  ]);

const isSecret = (key) =>
  or([
    () => key.match(new RegExp("password$", "gi")),
    //
    //get("x-ms-secret"),
  ]);

export const findTypesByDiscriminator =
  ({ swagger }) =>
  (typedef) =>
    pipe([
      tap((params) => {
        assert(swagger);
        assert(typedef);
      }),
      () => typedef,
      get("properties"),
      get(typedef.discriminator),
      get("enum", []),
      flatMap((enumValue) =>
        pipe([
          () => swagger,
          get("definitions"),
          filter(pipe([eq(get("x-ms-discriminator-value"), enumValue)])),
        ])()
      ),
    ])();

export const isOmit = ({ key, obj }) =>
  pipe([
    tap((params) => {
      assert(key);
    }),
    or([
      pipe([get("description"), includes("[Output Only]")]),
      get("readOnly"),
      and([
        () => key.match(new RegExp("Id$", "gi")),
        not(
          pipe([
            () => obj,
            get("description", ""),
            callProp("startsWith", "Name"),
          ])
        ),
      ]),
      () => key.match(new RegExp("status", "gi")),
      () => key.match(new RegExp("state", "gi")),
      isSecret(key),
    ]),
  ]);
