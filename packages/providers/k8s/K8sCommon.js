import assert from "node:assert";
import rubico from "rubico";
const {
  pipe,
  get,
  tap,
  eq,
  switchCase,
  assign,
  or,
  and,
  pick,
  map,
  not,
  omit,
} = rubico;
import rubicoX from "rubico/x/index.js";
const { find, first, isEmpty, isFunction, identity, defaultsDeep } = rubicoX;
import { detailedDiff } from "deep-object-diff";
import * as Diff from "diff";

import fs from "node:fs";
import https from "node:https";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "K8sCommon" });
import { tos } from "@grucloud/core/tos.js";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";
import {
  isOurMinionObject,
  omitIfEmpty,
  compare,
  assignHasDiff,
} from "@grucloud/core/Common.js";

export const inferNameNamespace = () =>
  pipe([
    get("metadata"),
    tap((metadata) => {
      assert(metadata);
    }),
    ({ name, namespace = "default" }) => `${namespace}::${name}`,
    tap((params) => {
      assert(true);
    }),
  ]);

export const inferNameNamespaceLess = () =>
  pipe([
    get("metadata.name"),
    tap((name) => {
      assert(name);
    }),
  ]);

const getNamespace = pipe([
  switchCase([isEmpty, () => `default`, get("name")]),
  tap((namespaceName) => {
    //logger.debug(`getNamespace namespaceName: ${namespaceName}`);
    assert(namespaceName);
  }),
]);

export { getNamespace };

const pickCompare = ({ metadata, spec, data }) => ({
  metadata: pick(["annotations", "labels"])(metadata),
  spec: pipe([
    () => spec,
    //TODO move in compare
    assign({
      template: pipe([
        get("template"),
        assign({
          spec: pipe([
            get("spec"),
            assign({
              containers: pipe([
                get("containers"),
                map(
                  assign({
                    volumeMounts: pipe([
                      get("volumeMounts"),
                      omit(["readOnly"]),
                    ]),
                  })
                ),
              ]),
            }),
          ]),
        }),
      ]),
    }),
  ])(),
  data,
});

export const compareK8s = ({ filterAll, filterTarget, filterLive } = {}) =>
  pipe([
    compare({
      filterAll,
      filterTarget,
      filterTargetDefault: pipe([pickCompare]),
      filterLive,
      filterLiveDefault: pipe([
        pickCompare,
        omitIfEmpty([
          //TODO remove
          "spec.template.spec.containers[0].env",
          "metadata.annotations",
        ]),
      ]),
    }),
    tap((params) => {
      assert(true);
    }),
    assign({
      targetDiff: pipe([
        get("targetDiff"),
        omitIfEmpty(["updated.data", "updated"]),
        omit(["added", "deleted"]),
      ]),
      liveDiff: pipe([
        get("liveDiff"),
        omit(["deleted"]),
        omitIfEmpty(["added", "updated.data", "updated"]),
      ]),
    }),
    assignHasDiff,
  ]);

export const displayNameResourceDefault = ({ name }) => name;
export const displayNameResourceNamespace = ({
  name,
  dependencies,
  properties,
}) =>
  pipe([
    tap(() => {
      assert(name);
      assert(isFunction(properties));
      assert(isFunction(dependencies));
    }),
    () => name,
  ])();

export const displayNameDefault = pipe([get("name")]);
export const displayNameNamespace = ({ name }) =>
  pipe([
    tap(() => {
      assert(name);
    }),
    () => name,
  ])();

export const shouldRetryOnException = ({ error, name }) => {
  logger.error(`k8s shouldRetryOnException ${tos({ name, error })}`);
  return false;
};

export const getServerUrl = (kubeConfig) =>
  pipe([
    () => kubeConfig,
    tap((kubeConfig) => {
      //logger.debug("getServerUrl");
      assert(kubeConfig);
    }),
    get("clusters"),
    find(eq(get("name"), kubeConfig["current-context"])),
    get("cluster.server"),
    tap.if(isEmpty, () => {
      throw Error(`missing clusters[0].server ${tos({ kubeConfig })}`);
    }),
    tap((server) => {
      logger.debug(`getServerUrl ${server}`);
    }),
  ])();

const findCluster = (kubeConfig) =>
  pipe([
    tap(() => {
      //assert(kubeConfig["current-context"]);
    }),
    () => kubeConfig,
    get("clusters"),
    find(eq(get("name"), kubeConfig["current-context"])),
    tap((cluster) => {
      assert(cluster);
    }),
  ])();

const findContext = (kubeConfig) =>
  pipe([
    tap(() => {
      //assert(kubeConfig["current-context"]);
    }),
    () => kubeConfig,
    get("contexts"),
    find(eq(get("name"), kubeConfig["current-context"])),
    tap((context) => {
      //assert(context);
    }),
  ])();

export { findContext };

const findUser = (kubeConfig) =>
  pipe([
    tap(() => {
      assert(kubeConfig);
      //assert(kubeConfig["current-context"]);
      //assert(kubeConfig.users);
    }),
    () => kubeConfig,
    findContext,
    get("context.user"),
    tap((user) => {
      //assert(user);
    }),
    (user) =>
      pipe([
        () => kubeConfig.users,
        find(eq(get("name"), user)),
        get("user"),
      ])(),
    tap((params) => {
      assert(true);
    }),
  ])();
export { findUser };

export const createAxiosMakerK8s = ({ config, contentType }) =>
  pipe([
    config.kubeConfig,
    (kubeConfig) =>
      pipe([
        () => kubeConfig,
        findUser,
        tap((user) => {
          //assert(user);
        }),
        switchCase([
          // GCP GKE
          get("auth-provider.config"),
          pipe([
            () => kubeConfig,
            findCluster,
            get("cluster"),
            tap((cluster) => {
              assert(cluster);
            }),
            (cluster) =>
              new https.Agent({
                ca: [
                  Buffer.from(cluster["certificate-authority-data"], "base64"),
                ],
              }),
          ]),
          // AWS EKS, minikube
          and([get("client-certificate"), get("client-key")]),
          (user) =>
            new https.Agent({
              rejectUnauthorized: false,
              cert: fs.readFileSync(user["client-certificate"]),
              key: fs.readFileSync(user["client-key"]),
            }),
          // Azure AKS
          and([get("client-certificate-data"), get("client-key-data")]),
          (user) =>
            new https.Agent({
              rejectUnauthorized: false,
              cert: Buffer.from(user["client-certificate-data"], "base64"),
              key: Buffer.from(user["client-key-data"], "base64"),
            }),
          () => undefined,
        ]),
        (httpsAgent) =>
          AxiosMaker({
            contentType,
            httpsAgent,
            timeout: 15e3,
            onHeaders: pipe([
              tap(() => {
                assert(
                  config.accessToken,
                  "config.accessToken function not set"
                );
              }),
              () => config.accessToken(),
              switchCase([
                isEmpty,
                () => ({}),
                (accessToken) => ({
                  Authorization: `Bearer ${accessToken}`,
                }),
              ]),
            ]),
          }),
      ])(),
  ])();

export const isOurMinion = ({ live, lives, config }) =>
  or([
    () => isOurMinionObject({ tags: live.metadata.annotations, config }),
    pipe([
      tap(() => {
        assert(lives);
        logger.info(`isOurMinion ${live.metadata.name}`);
      }),
      () => first(live.metadata.ownerReferences),
      switchCase([
        not(isEmpty),
        ({ kind, uid }) =>
          pipe([
            lives.getByType({
              providerName: config.providerName,
              type: kind,
            }),
            find(eq(get("live.metadata.uid"), uid)),
            get("managedByUs"),
            tap((result) => {
              logger.info(`isOurMinion ${live.metadata?.name}: ${result}`);
            }),
          ])(),
        () => false,
      ]),
    ]),
  ])();
