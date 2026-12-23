import assert from "node:assert";
import {
  all,
  and,
  applyTo,
  assign,
  defaultsDeep,
  eq,
  find,
  first,
  get,
  identity,
  isEmpty,
  isFunction,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { detailedDiff } from "deep-object-diff";
import * as Diff from "diff";

import fs from "node:fs/promises";
import { Agent } from "undici";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "K8sCommon" });
import { tos } from "@grucloud/core/tos.js";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";
import HttpClient from "@grucloud/core/HttpClient.js";
import {
  isOurMinionObject,
  omitIfEmpty,
  compare,
  assignHasDiff,
} from "@grucloud/core/Common.js";

export const inferNameNamespace = () =>
  pipe(
    get("metadata"),
    tap((metadata) => {
      assert(metadata);
    }),
    ({ name, namespace = "default" }) => `${namespace}::${name}`
  );

export const inferNameNamespaceLess = () =>
  pipe(
    get("metadata.name"),
    tap((name) => {
      assert(name);
    })
  );

const getNamespace = pipe(
  switchCase(isEmpty, `default`, get("name")),
  tap((namespaceName) => {
    //logger.debug(`getNamespace namespaceName: ${namespaceName}`);
    assert(namespaceName);
  })
);

export { getNamespace };

const pickCompare = ({ metadata, spec, data }) => ({
  metadata: pipe(metadata, pick(["annotations", "labels"])),
  spec: pipe(
    () => spec,
    //TODO move in compare
    assign({
      template: pipe(
        get("template"),
        assign({
          spec: pipe(
            get("spec"),
            assign({
              containers: pipe(
                get("containers"),
                map(
                  assign({
                    volumeMounts: pipe(get("volumeMounts"), omit(["readOnly"])),
                  })
                )
              ),
            })
          ),
        })
      ),
    })
  )(),
  data,
});

export const compareK8s = ({ filterAll, filterTarget, filterLive } = {}) =>
  pipe(
    compare({
      filterAll,
      filterTarget,
      filterTargetDefault: pipe(pickCompare),
      filterLive,
      filterLiveDefault: pipe(
        pickCompare,
        omitIfEmpty([
          //TODO remove
          "spec.template.spec.containers[0].env",
          "metadata.annotations",
        ])
      ),
    }),

    assign({
      targetDiff: pipe(
        get("targetDiff"),
        omitIfEmpty(["updated.data", "updated"]),
        omit(["added", "deleted"])
      ),
      liveDiff: pipe(
        get("liveDiff"),
        omit(["deleted"]),
        omitIfEmpty(["added", "updated.data", "updated"])
      ),
    }),
    assignHasDiff
  );

export const displayNameResourceDefault = get("name");
export const displayNameResourceNamespace = ({
  name,
  dependencies,
  properties,
}) =>
  pipe(
    tap(() => {
      assert(name);
      assert(isFunction(properties));
      assert(isFunction(dependencies));
    }),
    () => name
  )();

export const displayNameDefault = pipe(get("name"));
export const displayNameNamespace = ({ name }) =>
  pipe(
    tap(() => {
      assert(name);
    }),
    () => name
  )();

export const shouldRetryOnException = ({ error, name }) =>
  pipe(
    tap(() => {
      logger.error(`k8s shouldRetryOnException ${tos({ name, error })}`);
    }),
    () => false
  )();

export const getServerUrl = (kubeConfig) =>
  pipe(
    () => kubeConfig,
    tap((kubeConfig) => {
      //logger.debug("getServerUrl");
      assert(kubeConfig);
    }),
    get("clusters"),
    find(eq(get("name"), kubeConfig["current-context"])),
    get("cluster.server"),
    tap((server) => {
      assert(
        !isEmpty(server),
        `missing clusters[0].server ${tos({ kubeConfig })}`
      );
    }),
    tap((server) => {
      logger.debug(`getServerUrl ${server}`);
    })
  )();

export const joinServerUrl = (kubeConfig) => (path) =>
  pipe(kubeConfig, getServerUrl, joinUrl, applyTo(path))();

export const joinDeleteUrl = (kubeConfig) =>
  pipe(
    joinServerUrl(kubeConfig),
    (url) => new URL(url),
    tap((url) => {
      url.searchParams.set("gracePeriodSeconds", "10");
    }),
    get("href")
  );

const findCluster = (kubeConfig) =>
  pipe(
    () => kubeConfig,
    get("clusters"),
    find(eq(get("name"), kubeConfig["current-context"])),
    tap((cluster) => {
      assert(cluster);
    })
  )();

const findContext = (kubeConfig) =>
  pipe(
    () => kubeConfig,
    get("contexts"),
    find(eq(get("name"), kubeConfig["current-context"]))
  )();

export { findContext };

const findUser = (kubeConfig) =>
  pipe(
    tap(() => {
      assert(kubeConfig);
      //assert(kubeConfig["current-context"]);
      //assert(kubeConfig.users);
    }),
    () => kubeConfig,
    findContext,
    get("context.user"),

    (user) =>
      pipe(() => kubeConfig.users, find(eq(get("name"), user)), get("user"))()
  )();
export { findUser };

export const createHttpClientK8s = ({ config, contentType }) =>
  pipe(config.kubeConfig, (kubeConfig) =>
    pipe(
      () => kubeConfig,
      findUser,

      switchCase(
        // GCP GKE
        get("auth-provider.config"),
        pipe(
          () => kubeConfig,
          findCluster,
          get("cluster"),
          tap((cluster) => {
            assert(cluster);
          }),
          (cluster) =>
            new Agent({
              connect: {
                ca: [
                  Buffer.from(cluster["certificate-authority-data"], "base64"),
                ],
              },
            })
        ),
        // AWS EKS, minikube
        and(get("client-certificate"), get("client-key")),
        pipe(
          all({
            cert: pipe(get("client-certificate"), fs.readFile),
            key: pipe(get("client-key"), fs.readFile),
          }),
          ({ cert, key }) =>
            new Agent({
              connect: {
                rejectUnauthorized: false,
                cert,
                key,
              },
            })
        ),
        // Azure AKS
        and(get("client-certificate-data"), get("client-key-data")),
        (user) =>
          new Agent({
            connect: {
              rejectUnauthorized: false,
              cert: Buffer.from(user["client-certificate-data"], "base64"),
              key: Buffer.from(user["client-key-data"], "base64"),
            },
          }),
        undefined
      ),
      (dispatcher) => ({
        contentType,
        dispatcher,
        timeout: 15e3,
        onHeaders: pipe(
          tap(() => {
            assert(config.accessToken, "config.accessToken function not set");
          }),
          () => config.accessToken(),
          switchCase(
            isEmpty,
            () => ({}),
            (accessToken) => ({
              Authorization: `Bearer ${accessToken}`,
            })
          )
        ),
      }),
      HttpClient
    )()
  )();

export const isOurMinion = ({ live, lives, config }) =>
  or(
    () => isOurMinionObject({ tags: live.metadata.annotations, config }),
    pipe(
      tap(() => {
        assert(lives);
        logger.info(`isOurMinion ${live.metadata.name}`);
      }),
      () => first(live.metadata.ownerReferences),
      switchCase(
        not(isEmpty),
        ({ kind, uid }) =>
          pipe(
            lives.getByType({
              providerName: config.providerName,
              type: kind,
            }),
            find(eq(get("live.metadata.uid"), uid)),
            get("managedByUs"),
            tap((result) => {
              logger.info(`isOurMinion ${live.metadata?.name}: ${result}`);
            })
          )(),
        false
      )
    )
  )();
