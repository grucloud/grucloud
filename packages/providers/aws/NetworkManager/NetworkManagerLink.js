import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { Tagger } from "./NetworkManagerCommon.js";

const buildArn = () =>
  pipe([
    get("LinkArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const findId = () => pipe([get("LinkId")]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html
export const NetworkManagerLink = () => ({
  type: "Link",
  package: "networkmanager",
  client: "NetworkManager",
  ignoreErrorCodes: ["ResourceNotFoundException", "ValidationException"],
  findName: findNameInTagsOrId({ findId }),
  findId,
  pickId: pipe([pick(["LinkArn"])]),
  omitProperties: [
    "GlobalNetworkId",
    "SiteId",
    "CreatedAt",
    "State",
    "LinkArn",
    "LinkId",
  ],
  dependencies: {
    globalNetwork: {
      type: "GlobalNetwork",
      group: "NetworkManager",
      parent: true,
      dependencyId: ({ lives, config }) => get("GlobalNetworkId"),
    },
    site: {
      type: "Site",
      group: "NetworkManager",
      parent: true,
      dependencyId: ({ lives, config }) => get("SiteId"),
    },
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#getLinks-property
  getById: {
    method: "getLinks",
    pickId: pipe([
      ({ GlobalNetworkId, SiteId, LinkId }) => ({
        GlobalNetworkId,
        SiteId,
        LinkIds: [LinkId],
      }),
    ]),
    getField: "Links",
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#createLink-property
  create: {
    method: "createLink",
    pickCreated: ({ payload }) => pipe([get("Link")]),
    isInstanceUp: pipe([eq(get("State"), "AVAILABLE")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#updateLink-property
  update: {
    method: "updateLink",
    filterParams: ({ payload }) =>
      pipe([
        () => payload,
        defaultsDeep(
          pipe([() => live, pick(["LinkId", "SiteId", "GlobalNetworkId"])])()
        ),
      ]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#deleteLink-property
  destroy: {
    method: "deleteLink",
    pickId: pipe([pick(["GlobalNetworkId", "SiteId", "LinkId"])]),
  },
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#getLinks-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "GlobalNetwork", group: "NetworkManager" },
          pickKey: pipe([pick(["GlobalNetworkId"])]),
          method: "getLinks",
          getParam: "Links",
          config,
        }),
    ])(),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { globalNetwork, site },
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
      when(
        () => site,
        defaultsDeep({
          SiteId: getField(site, "SiteId"),
        })
      ),
    ])(),
});
