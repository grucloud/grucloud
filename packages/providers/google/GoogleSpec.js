import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  flatMap,
  get,
  identity,
  isEmpty,
  last,
  map,
  omit,
  pipe,
  switchCase,
  tap,
  values,
} from "riocuru";

import { compare, omitIfEmpty } from "@grucloud/core/Common.js";

import { deepPick } from "@grucloud/core/utils/deepPick.js";
import { deepDefaults } from "@grucloud/core/utils/deepDefault.js";
import { deepOmit } from "@grucloud/core/utils/deepOmit.js";

import GoogleClient from "./GoogleClient.js";

import GcpCompute from "./resources/compute/index.js";
import GcpIam from "./resources/iam/index.js";
import GcpStorage from "./resources/storage/index.js";
import GcpDns from "./resources/dns/index.js";
import GcpRun from "./resources/run/index.js";

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const Schema = require("./schema/GoogleSchema.json");

const createSpecsOveride = (config) =>
  pipe(
    () => [
      //
      GcpStorage,
      GcpIam,
      GcpCompute,
      GcpDns,
      GcpRun,
    ],
    flatMap((spec) => spec({ config }))
  )();

const buildDefaultSpec = all({
  ignoreResource: () => () => pipe(get("isDefault")),
  pathLiveFromParent:
    () =>
    ({ live, id }) =>
      callProp("replace", /({.*})/, id),
  findName:
    ({ methods, dependencies }) =>
    () =>
    (live) =>
      pipe(
        tap((params) => {
          assert(live);
          //assert(dependencies);
        }),
        () => live,
        get("name"),
        tap((name) => {
          assert(name, `missing name ${JSON.stringify(live)}`);
        })
      )(),
  inferName:
    ({ dependencies }) =>
    ({ dependenciesSpec }) =>
    ({ name }) =>
      pipe(
        tap(() => {
          assert(dependencies);
          assert(dependenciesSpec);
        }),
        () => dependencies,
        map.entries(([key, dep]) => [key, { varName: key, ...dep }]),
        filter(get("parent")),
        values,
        last,
        switchCase(isEmpty, "", ({ varName }) =>
          pipe(
            () => dependenciesSpec,
            get(varName),
            tap((name) => {
              assert(name);
            }),
            append("::")
          )()
        ),
        append(name)
      )(),
  Client:
    ({ dependencies }) =>
    ({ spec, config, lives }) =>
      GoogleClient({
        spec,
        dependencies,
        config,
        lives,
      }),
  filterLive:
    ({ pickPropertiesCreate = [], omitProperties = [], dependencies }) =>
    ({ providerConfig, lives }) =>
      //TODO
      pipe(
        tap((params) => {
          assert(lives);
          assert(pickPropertiesCreate);
          assert(providerConfig);
          assert(dependencies);
        }),
        deepOmit(omitProperties),
        omit(["labelFingerprint", "fingerprint"])

        //filterLiveDependencyArray({ dependencies, providerConfig, lives }),
      ),
  compare: ({
    pickPropertiesCreate = [],
    omitProperties = [],
    omitPropertiesExtra = [],
    propertiesDefaultArray,
  }) =>
    pipe(
      () => ({
        filterTarget: (input) =>
          tap((params) => {
            assert(input);
          }),
        filterLive: ({ live, config, filterLiveExtra = () => identity }) =>
          filterLiveExtra({ live, providerConfig: config }),
        filterAll: () =>
          pipe(
            tap((params) => {
              assert(pickPropertiesCreate);
            }),
            deepPick(pickPropertiesCreate),
            deepDefaults(propertiesDefaultArray),
            omit(omitProperties),
            omit(omitPropertiesExtra),
            omit([
              //TODO keep the name and add inferName
              "name",
            ]),
            omitIfEmpty(["properties"]),
          ),
      }),
      compare
    )(),
  //isOurMinion: () => AzTag.isOurMinion,
});

const addDefaultSpecs = pipe(
  map((spec) => ({ ...buildDefaultSpec(spec), ...spec }))
);

const findByGroupAndType = ({ group, type }) =>
  pipe(
    tap((params) => {
      assert(type);
      assert(group);
    }),
    find(and(eq(get("group"), group), eq(get("type"), type)))
  );

const mergeSpec = ({ specsGen, specsOveride }) =>
  pipe(
    tap((params) => {
      assert(Array.isArray(specsGen));
      assert(Array.isArray(specsOveride));
    }),
    () => specsOveride,
    map((overideSpec) =>
      pipe(
        () => specsGen,
        findByGroupAndType(overideSpec),
        (found) => ({ ...found, ...overideSpec })
      )()
    )
  )();

export const fnSpecs = (config) =>
  pipe(
    assign({
      specsOveride: () => createSpecsOveride(config),
      specsGen: pipe(() => Schema),
    }),
    assign({
      specsOveride: mergeSpec,
    }),
    assign({
      specsGen: ({ specsGen, specsOveride }) =>
        pipe(
          () => specsGen,
          filterOut((spec) =>
            pipe(() => specsOveride, findByGroupAndType(spec))()
          )
        )(),
    }),
    ({ specsGen, specsOveride }) => [...specsGen, ...specsOveride],
    map(assign({ groupType: pipe(({ group, type }) => `${group}::${type}`) })),
    callProp("sort", (a, b) => a.groupType.localeCompare(b.groupType)),
    addDefaultSpecs
  )();
