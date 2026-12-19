import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, map, get, switchCase, assign, reduce } = rubico;
import rubicoX from "rubico/x/index.js";
const { isObject, identity } = rubicoX;

const dereference = ({ schemas }) =>
  pipe([
    tap((obj) => {
      assert(schemas);
    }),
    switchCase([
      Array.isArray,
      map((obj) => dereference({ schemas })(obj)),
      isObject,
      pipe([
        Object.entries,
        map(([key, value]) =>
          pipe([
            switchCase([
              () => key === "$ref",
              pipe([() => [dereference({ schemas })(schemas[value])]]),
              pipe([() => [key, dereference({ schemas })(value)]]),
            ]),
          ])()
        ),
        // Cannot use Object.fromEntries because key can be an object.
        reduce(
          (acc, [key, value]) =>
            switchCase([
              () => isObject(key),
              () => ({ ...acc, ...key }),
              () => ({ ...acc, [key]: value }),
            ])(),
          {}
        ),
      ]),
      identity,
    ]),
  ]);

export const discoveryDereference = ({ schemas }) =>
  pipe([
    map(
      assign({
        methods: ({ methods }) =>
          pipe([
            () => methods,
            map(
              assign({
                response: pipe([
                  get("response"),
                  tap((response) => {
                    //assert(response);
                  }),
                  dereference({ schemas }),
                ]),
              })
            ),
          ])(),
      })
    ),
  ]);
