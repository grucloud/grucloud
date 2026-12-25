import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  find,
  get,
  identity,
  isEmpty,
  isObject,
  not,
  objOf,
  or,
  pick,
  pipe,
  prepend,
  switchCase,
  tap,
  when,
} from "riocuru";
import { once } from "node:events";
import tls from "node:tls";
import { updateResourceArray } from "@grucloud/core/updateResourceArray.js";

import { hasDependency } from "@grucloud/core/generatorUtils.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "IamOIDC",
});

import { buildTags } from "../AwsCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import {
  tagResourceIam,
  untagResourceIam,
  ignoreErrorCodes,
} from "./IAMCommon.js";

const formatThumbPrint = pipe(
  get("fingerprint"),
  callProp("replace", /:/g, ""),
  callProp("toLowerCase")
);

// Walks up the issuers until one is missing or already seen: the chain may loop on the root.
const findLastCertificate = ({ certificate, seen }) =>
  pipe(
    certificate,
    tap(() => {
      seen.add(certificate);
      logger.debug(`issuer: ${JSON.stringify(certificate.issuer)}`);
      logger.debug(`subject: ${JSON.stringify(certificate.subject)}`);
      logger.debug(`fingerprint: ${formatThumbPrint(certificate)}`);
    }),
    get("issuerCertificate"),
    switchCase(
      and(
        isObject,
        not((issuer) => seen.has(issuer))
      ),
      pipe(all({ certificate: identity, seen }), findLastCertificate),
      () => certificate
    )
  );

const getLastCertificate = (certificate) =>
  findLastCertificate({ certificate, seen: new Set() });

// Rejects when the connection fails
const waitForConnection = (tlsStream) => once(tlsStream, "secureConnect");

const readPeerCertificate = (tlsStream) =>
  pipe(
    tlsStream,
    tap(waitForConnection),
    all({ certificate: callProp("getPeerCertificate", true) }),
    tap(() => tlsStream.destroy()),
    get("certificate")
  );

// https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc_verify-thumbprint.html
const fetchThumbprint = ({ Url }) =>
  pipe(
    tap(() => {
      logger.info(`fetchFingerPrint ${Url}`);
    }),
    () => new URL(Url),
    all({
      host: get("hostname"),
      port: pipe(get("port"), when(isEmpty, 443)),
      rejectUnauthorized: false,
    }),
    tls.connect,
    readPeerCertificate,
    getLastCertificate,
    formatThumbPrint,
    tap((fingerprint) => {
      logger.debug(`fingerprint ${fingerprint}`);
    })
  )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#tagOpenIDConnectProvider-property
const tagResource = tagResourceIam({
  field: "OpenIDConnectProviderArn",
  method: "tagOpenIDConnectProvider",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#untagOpenIDConnectProvider-property
const untagResource = untagResourceIam({
  field: "OpenIDConnectProviderArn",
  method: "untagOpenIDConnectProvider",
});

const decorate = ({ endpoint, live }) =>
  pipe(
    tap(() => {
      assert(live.OpenIDConnectProviderArn);
    }),
    pick(["ClientIDList", "ThumbprintList", "Url", "CreateDate"]),
    // TODO order ClientIDList
    assign({
      OpenIDConnectProviderArn: () => live.OpenIDConnectProviderArn,
    }),
    assign({
      Tags: pipe(pickId, endpoint().listOpenIDConnectProviderTags, get("Tags")),
    })
  );

const findId = () =>
  pipe(
    get("OpenIDConnectProviderArn"),
    tap((OpenIDConnectProviderArn) => {
      assert(OpenIDConnectProviderArn);
    })
  );

const pickId = pipe(
  tap(({ OpenIDConnectProviderArn }) => {
    assert(OpenIDConnectProviderArn);
  }),
  pick(["OpenIDConnectProviderArn"])
);

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      get("Url"),
      (Url) =>
        pipe(
          lives.getByType({
            providerName: config.providerName,
            type: "Cluster",
            group: "EKS",
          }),
          find(eq(get("live.identity.oidc.issuer"), `https://${Url}`)),
          get("name"),
          switchCase(
            isEmpty,
            pipe(() => Url, callProp("replace", "https://", "")),
            prepend("eks-cluster::")
          )
        )(),
      prepend("oidp::")
    )();

const addClientID = ({ endpoint, live }) =>
  pipe(
    tap((ClientID) => {
      assert(ClientID);
      assert(live);
    }),
    objOf("ClientID"),
    defaultsDeep(pickId(live)),
    endpoint().addClientIDToOpenIDConnectProvider
  );

const removeClientID = ({ endpoint, live }) =>
  pipe(
    tap((ClientID) => {
      assert(ClientID);
      assert(live);
    }),
    objOf("ClientID"),
    defaultsDeep(pickId(live)),
    endpoint().removeClientIDFromOpenIDConnectProvider
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const IAMOpenIDConnectProvider = ({ compare }) => ({
  type: "OpenIDConnectProvider",
  package: "iam",
  client: "IAM",
  propertiesDefault: {},
  propertiesRemovable: ["ClientIDList"],
  omitProperties: ["ThumbprintList", "CreateDate", "OpenIDConnectProviderArn"],
  inferName:
    ({ dependenciesSpec }) =>
    (properties) =>
      pipe(
        () => dependenciesSpec,
        switchCase(
          get("cluster"),
          pipe(get("cluster"), prepend("eks-cluster::")),
          pipe(
            () => properties,
            get("Url"),
            tap((Url) => {
              assert(Url);
            }),
            callProp("replace", "https://", "")
          )
        ),
        prepend("oidp::")
      )(),
  findName,
  findId,
  ignoreErrorCodes,
  filterLive: () => pick(["ClientIDList", "Url"]),
  dependencies: {
    cluster: {
      type: "Cluster",
      group: "EKS",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "Cluster",
              group: "EKS",
              providerName: config.providerName,
            }),
            find(eq(get("live.identity.oidc.issuer"), `https://${live.Url}`)),
            get("id")
          )(),
    },
  },
  compare: compare({
    filterLive: () =>
      pipe(assign({ Url: pipe(get("Url"), prepend("https://")) })),
  }),
  hasNoProperty: ({ lives, resource }) =>
    pipe(
      () => resource,
      or(hasDependency({ type: "Cluster", group: "EKS" }))
    )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#getOpenIDConnectProvider-property
  getById: {
    pickId,
    method: "getOpenIDConnectProvider",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#listOpenIDConnectProviders-property
  getList: {
    method: "listOpenIDConnectProviders",
    getParam: "OpenIDConnectProviderList",
    decorate: ({ getById }) =>
      pipe(
        tap((Arn) => {
          assert(Arn);
        }),
        ({ Arn }) => ({ OpenIDConnectProviderArn: Arn }),
        getById
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#createOpenIDConnectProvider-property
  create: {
    method: "createOpenIDConnectProvider",
    filterPayload: (payload) =>
      pipe(
        tap(() => {
          assert(payload.Url);
        }),
        () => ({ Url: payload.Url }),
        fetchThumbprint,
        (thumbprint) =>
          pipe(payload, defaultsDeep({ ThumbprintList: [thumbprint] }))
      )(),
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#addClientIDToOpenIDConnectProvider-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#removeClientIDFromOpenIDConnectProvider-property
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => ({ payload, live, diff }),
        updateResourceArray({
          endpoint,
          arrayPath: "ClientIDList",
          onAdd: addClientID,
          onRemove: removeClientID,
        })
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#deleteOpenIDConnectProvider-property
  destroy: {
    pickId,
    method: "deleteOpenIDConnectProvider",
  },
  getByName: getByNameCore,
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, Url, ...otherProps },
    dependencies: { cluster },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(name);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ config, namespace, name, UserTags: Tags }),
      }),
      defaultsDeep(
        switchCase(
          () => cluster,
          () => ({
            Url: getField(cluster, "identity.oidc.issuer"),
          }),
          () => ({
            Url: `https://${Url}`,
          })
        )()
      ),
      defaultsDeep({ ClientIDList: ["sts.amazonaws.com"] })
    )(),
});
