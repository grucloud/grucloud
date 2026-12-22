import assert from "node:assert";
import { randomUUID } from "node:crypto";
import {
  all,
  callProp,
  get,
  map,
  pipe,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import Logger from "@grucloud/core/logger.js";
import { tos } from "@grucloud/core/tos.js";

const logger = Logger({ prefix: "MockCloud" });

const initStates = [
  [
    "Ip",
    [
      [
        "47FF72A9-0665-4EA8-A7D2-9EAA3D749213",
        {
          id: "47FF72A9-0665-4EA8-A7D2-9EAA3D749213",
          name: "ip1",
          address: "51.15.246.48",
        },
      ],
      [
        "57890757-7E7C-4E35-A9B5-201FE1FBD2E0",
        {
          id: "57890757-7E7C-4E35-A9B5-201FE1FBD2E0",
          name: "ip2",
          address: "51.15.246.50",
        },
      ],
    ],
  ],
  [
    "Image",
    [
      [
        "1",
        {
          name: "Ubuntu",
          id: "47FF72A9-0665-4EA8-A7D2-9EAA3D749214",
          arch: "x86_64",
        },
      ],
      [
        "2",
        {
          name: "CentOS",
          id: "57890757-7E7C-4E35-A9B5-201FE1FBD2E1",
          arch: "x86_64",
        },
      ],
    ],
  ],
  ["Volume", [["1", { id: "1", name: "volume" }]]],
  ["SecurityGroup"],
  ["Server", [["1", { id: "1", name: "myserver" }]]],
];

const fail = (message) => () => assert.fail(new Error(message));

const resourceOf =
  (resourceMap) =>
  ({ type, method }) =>
    pipe(
      resourceMap,
      callProp("get", type),
      unless(Boolean, fail(`${method} cannot find type ${tos({ type })}`))
    );

const onGet =
  (resourceOf) =>
  ({ type, id }) =>
    pipe(
      { type, method: "onGet" },
      resourceOf,
      unless(
        callProp("has", id),
        fail(`onGet cannot find ${tos({ type, id })}`)
      ),
      callProp("get", id),
      tap((item) => {
        logger.info(`onGet ${tos({ item })}`);
      })
    );

const onDestroy =
  ({ resourceOf, resourceNameMap }) =>
  ({ type, id }) =>
    pipe(
      Promise.resolve({ type, method: "onDestroy" }),
      resourceOf,
      switchCase(
        callProp("has", id),
        (resource) =>
          pipe(
            resource,
            callProp("get", id),
            tap(({ name }) => {
              assert(name);
              resourceNameMap.delete(name);
              resource.delete(id);
              logger.info(`onDestroy #remaining ${resource.size}`);
            }),
            () => undefined
          ),
        () => {
          logger.error(`onDestroy cannot find ${tos({ type, id })}`);
        }
      )
    );

const onList =
  (resourceOf) =>
  ({ type }) =>
    pipe(
      { type, method: "onList" },
      resourceOf,
      (resource) => [...resource.values()],
      tap((items) => {
        logger.debug(`onList type: ${type}, result: ${tos(items)}`);
      })
    );

const onCreate =
  ({ resourceOf, resourceNameMap }) =>
  ({ type, payload }) =>
    pipe(
      { type, method: "onCreate" },
      tap(() => {
        logger.info(`onCreate ${tos({ type, payload })}`);
        assert(payload.name);
      }),
      resourceOf,
      when(
        () => resourceNameMap.has(payload.name),
        fail(`${payload.name} already created`)
      ),
      (resource) =>
        pipe(
          () => ({ id: randomUUID(), ...payload }),
          tap((item) => {
            resourceNameMap.set(payload.name, item);
            resource.set(item.id, item);
          })
        )()
    );

const cloud = all({
  onGet: pipe(get("resourceOf"), onGet),
  onCreate,
  onDestroy,
  onList: pipe(get("resourceOf"), onList),
});

export const MockCloud = pipe(
  () => initStates,
  map(([type, entries = []]) => [type, new Map(structuredClone(entries))]),
  (entries) => ({
    resourceOf: resourceOf(new Map(entries)),
    resourceNameMap: new Map(),
  }),
  cloud
);
