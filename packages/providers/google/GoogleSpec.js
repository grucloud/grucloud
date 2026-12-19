import assert from "node:assert";
import rubico from "rubico";
const {
  flatMap,
  pipe,
  tap,
  map,
  assign,
  eq,
  get,
  filter,
  and,
  not,
  fork,
  omit,
  switchCase,
} = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, find, identity, values, last, append, isEmpty } = rubicoX;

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
  pipe([
    () => [
      //
      GcpStorage,
      GcpIam,
      GcpCompute,
      GcpDns,
      GcpRun,
    ],
    flatMap((spec) => spec({ config })),
  ])();

const buildDefaultSpec = fork({
  ignoreResource: () => () => pipe([get("isDefault")]),
  pathLiveFromParent:
    () =>
    ({ live, id }) =>
      callProp("replace", new RegExp(`({.*})`), id),
  findName:
    ({ methods, dependencies }) =>
    () =>
    (live) =>
      pipe([
        tap((params) => {
          assert(live);
          //assert(dependencies);
        }),
        () => live,
        get("name"),
        tap((name) => {
          assert(name, `missing name ${JSON.stringify(live)}`);
        }),
      ])(),
  inferName:
    ({ dependencies }) =>
    ({ dependenciesSpec }) =>
    ({ name }) =>
      pipe([
        tap(() => {
          assert(dependencies);
          assert(dependenciesSpec);
        }),
        () => dependencies,
        map.entries(([key, dep]) => [key, { varName: key, ...dep }]),
        filter(get("parent")),
        values,
        last,
        switchCase([
          isEmpty,
          () => "",
          ({ varName }) =>
            pipe([
              () => dependenciesSpec,
              get(varName),
              tap((name) => {
                assert(name);
              }),
              append("::"),
            ])(),
        ]),
        append(name),
      ])(),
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
      pipe([
        tap((params) => {
          assert(lives);
          assert(pickPropertiesCreate);
          assert(providerConfig);
          assert(dependencies);
        }),
        deepOmit(omitProperties),
        omit(["labelFingerprint", "fingerprint"]),
        tap((params) => {
          assert(true);
        }),
        //filterLiveDependencyArray({ dependencies, providerConfig, lives }),
      ]),
  compare: ({
    pickPropertiesCreate = [],
    omitProperties = [],
    omitPropertiesExtra = [],
    propertiesDefaultArray,
  }) =>
    compare({
      filterTarget: (input) =>
        pipe([
          tap((params) => {
            assert(input);
          }),
        ]),
      filterLive: ({ live, config, filterLiveExtra = () => identity }) =>
        pipe([
          tap((params) => {
            assert(true);
          }),
          filterLiveExtra({ live, providerConfig: config }),
          tap((params) => {
            assert(true);
          }),
        ]),
      filterAll: () =>
        pipe([
          tap((params) => {
            assert(pickPropertiesCreate);
          }),
          deepPick(pickPropertiesCreate),
          tap((params) => {
            assert(true);
          }),
          deepDefaults(propertiesDefaultArray),
          tap((params) => {
            assert(true);
          }),
          omit(omitProperties),
          omit(omitPropertiesExtra),
          omit([
            //TODO keep the name and add inferName
            "name",
          ]),
          omitIfEmpty(["properties"]),
          tap((params) => {
            assert(true);
          }),
        ]),
    }),
  //isOurMinion: () => AzTag.isOurMinion,
});

const addDefaultSpecs = pipe([
  map((spec) => ({ ...buildDefaultSpec(spec), ...spec })),
  tap((params) => {
    assert(true);
  }),
]);

const findByGroupAndType = ({ group, type }) =>
  pipe([
    tap((params) => {
      assert(type);
      assert(group);
    }),
    find(and([eq(get("group"), group), eq(get("type"), type)])),
  ]);

const mergeSpec = ({ specsGen, specsOveride }) =>
  pipe([
    tap((params) => {
      assert(Array.isArray(specsGen));
      assert(Array.isArray(specsOveride));
    }),
    () => specsOveride,
    map((overideSpec) =>
      pipe([
        () => specsGen,
        findByGroupAndType(overideSpec),
        (found) => ({ ...found, ...overideSpec }),
      ])()
    ),
  ])();

export const fnSpecs = (config) =>
  pipe([
    assign({
      specsOveride: () => createSpecsOveride(config),
      specsGen: pipe([() => Schema]),
    }),
    assign({
      specsOveride: mergeSpec,
    }),
    assign({
      specsGen: ({ specsGen, specsOveride }) =>
        pipe([
          () => specsGen,
          filter(
            not((spec) =>
              pipe([() => specsOveride, findByGroupAndType(spec)])()
            )
          ),
        ])(),
    }),
    ({ specsGen, specsOveride }) => [...specsGen, ...specsOveride],
    map(
      assign({ groupType: pipe([({ group, type }) => `${group}::${type}`]) })
    ),
    callProp("sort", (a, b) => a.groupType.localeCompare(b.groupType)),
    addDefaultSpecs,
    tap((params) => {
      assert(true);
    }),
  ])();
