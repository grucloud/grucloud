import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, includes, when } = rubicoX;
import util from "node:util";

import { retryCall } from "@grucloud/core/Retry.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "CoreNetwork" });
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { Tagger } from "./NetworkManagerCommon.js";

const buildArn = () =>
  pipe([
    get("CoreNetworkArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const assignPolicyDocument = when(
  get("PolicyDocument"),
  assign({
    PolicyDocument: pipe([get("PolicyDocument"), JSON.stringify]),
  })
);

const findId = () => pipe([get("CoreNetworkId")]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#updateCoreNetwork-property
const updateCoreNetwork =
  ({ endpoint }) =>
  ({ payload, diff, live, lives }) =>
    pipe([
      () => live,
      pick(["CoreNetworkId"]),
      defaultsDeep({ Description: payload.Description }),
      endpoint().updateCoreNetwork,
    ])();

const updateCoreNetworkPolicy =
  ({ endpoint }) =>
  ({ payload, diff, live, lives }) =>
    pipe([
      () => live,
      pick(["CoreNetworkId"]),
      assign({
        PolicyDocument: pipe([
          () => payload,
          get("PolicyDocument"),
          JSON.stringify,
        ]),
      }),
      tryCatch(pipe([endpoint().putCoreNetworkPolicy]), (error) =>
        pipe([
          tap((params) => {
            logger.error(`putCoreNetworkPolicy:${util.inspect(error)} `);
          }),
        ])()
      ),
      () =>
        retryCall({
          name: `getCoreNetwork`,
          fn: pipe([
            () => live,
            pick(["CoreNetworkId"]),
            defaultsDeep({ Alias: "LATEST" }),
            endpoint().getCoreNetworkPolicy,
            get("CoreNetworkPolicy"),
          ]),
          config: { retryCount: 40, retryDelay: 5e3 },
          isExpectedResult: pipe([
            ({ ChangeSetState }) =>
              pipe([
                () => ["EXECUTION_SUCCEEDED", "READY_TO_EXECUTE"],
                includes(ChangeSetState),
              ])(),
          ]),
        }),
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#executeCoreNetworkChangeSet-property
      when(
        eq(get("ChangeSetState"), "READY_TO_EXECUTE"),
        pipe([
          pick(["CoreNetworkId", "PolicyVersionId"]),
          endpoint().executeCoreNetworkChangeSet,
          () =>
            retryCall({
              name: `getCoreNetwork`,
              fn: pipe([
                () => live,
                pick(["CoreNetworkId"]),
                defaultsDeep({ Alias: "LATEST" }),
                endpoint().getCoreNetworkPolicy,
                get("CoreNetworkPolicy"),
              ]),
              config: { retryCount: 40, retryDelay: 5e3 },
              isExpectedResult: pipe([
                tap(({ ChangeSetState }) => {
                  logger.info(
                    `putCoreNetworkPolicy: ChangeSetState: ${ChangeSetState} `
                  );
                }),
                eq(get("ChangeSetState"), "EXECUTION_SUCCEEDED"),
              ]),
            }),
        ])
      ),
    ])();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html
export const NetworkManagerCoreNetwork = () => ({
  type: "CoreNetwork",
  package: "networkmanager",
  client: "NetworkManager",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  findName: findNameInTagsOrId({ findId }),
  findId,
  pickId: pipe([pick(["CoreNetworkArn"])]),
  omitProperties: [
    "GlobalNetworkId",
    "CoreNetworkId",
    "CoreNetworkArn",
    "CreatedAt",
    "State",
    "Segments",
    "Edges",
    "PolicyVersionId",
  ],
  dependencies: {
    globalNetwork: {
      type: "GlobalNetwork",
      group: "NetworkManager",
      dependencyId: ({ lives, config }) => get("GlobalNetworkId"),
    },
  },
  getById: {
    method: "getCoreNetwork",
    pickId: pipe([pick(["CoreNetworkId"])]),
    getField: "CoreNetwork",
    decorate:
      ({ endpoint }) =>
      (live) =>
        pipe([
          () => live,
          pick(["CoreNetworkId"]),
          tryCatch(
            pipe([
              endpoint().getCoreNetworkPolicy,
              get("CoreNetworkPolicy"),
              when(
                get("PolicyDocument"),
                assign({
                  PolicyDocument: pipe([get("PolicyDocument"), JSON.parse]),
                })
              ),
              pick(["PolicyDocument", "PolicyVersionId"]),
            ]),
            // "ResourceNotFoundException"
            (error) =>
              pipe([
                tap((params) => {
                  assert(error);
                }),
                () => ({}),
              ])()
          ),
          defaultsDeep(live),
        ])(),
  },
  getList: {
    method: "listCoreNetworks",
    getParam: "CoreNetworks",
    decorate: ({ endpoint, getById }) => pipe([getById]),
    noSortKey: true,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#createCoreNetwork-property
  create: {
    method: "createCoreNetwork",
    pickCreated: ({ payload }) => pipe([get("CoreNetwork")]),
    isInstanceUp: pipe([eq(get("State"), "AVAILABLE")]),
    filterPayload: pipe([assignPolicyDocument]),
    configIsUp: { retryCount: 40 * 12, retryDelay: 5e3 },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#deleteCoreNetwork-property
  destroy: {
    // TODO
    // preDestroy: ({ endpoint,  }) =>
    //   live => pipe([
    //     tap((params) => {
    //       assert(true);
    //     }),
    //     () => live,
    //     pick(["CoreNetworkId"]),
    //     defaultsDeep({ Alias: "LATEST" }),
    //     endpoint().getCoreNetworkPolicy,
    //     tap((params) => {
    //       assert(true);
    //     }),
    //     get("CoreNetworkPolicy"),
    //     pick(["CoreNetworkId", "PolicyVersionId"]),
    //     endpoint().deleteCoreNetworkPolicyVersion,
    //   ])(),
    method: "deleteCoreNetwork",
    pickId: pipe([pick(["CoreNetworkId"])]),
  },
  update:
    ({ endpoint }) =>
    ({ payload, name, namespace, diff, live, lives }) =>
      pipe([
        () => ({ payload, diff, live }),
        tap.if(
          get("diff.liveDiff.updated.Description"),
          updateCoreNetwork({ endpoint })
        ),
        tap.if(
          get("diff.liveDiff.updated.PolicyDocument"),
          updateCoreNetworkPolicy({ endpoint })
        ),
      ])(),
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { globalNetwork },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(globalNetwork);
      }),
      () => otherProps,
      defaultsDeep({
        GlobalNetworkId: getField(globalNetwork, "GlobalNetworkId"),
        Tags: buildTags({ config, namespace, name, UserTags: Tags }),
      }),
    ])(),
});
