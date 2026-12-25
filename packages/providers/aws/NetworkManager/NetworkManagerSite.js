import assert from "node:assert";
import { defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { Tagger } from "./NetworkManagerCommon.js";

const buildArn = () =>
  pipe(
    get("SiteArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () =>
  pipe(
    get("SiteId"),
    tap((SiteId) => {
      assert(SiteId);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html
export const NetworkManagerSite = () => ({
  type: "Site",
  package: "networkmanager",
  client: "NetworkManager",
  ignoreErrorCodes: ["ResourceNotFoundException", "ValidationException"],
  findName: findNameInTagsOrId({ findId }),
  findId,
  pickId: pipe(pick(["SiteArn"])),
  omitProperties: [
    "GlobalNetworkId",
    "SiteId",
    "SiteArn",
    "CreatedAt",
    "State",
  ],
  dependencies: {
    globalNetwork: {
      type: "GlobalNetwork",
      group: "NetworkManager",
      parent: true,
      dependencyId: ({ lives, config }) => get("GlobalNetworkId"),
    },
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#getSites-property
  getById: {
    method: "getSites",
    pickId: pipe(({ GlobalNetworkId, SiteId }) => ({
      GlobalNetworkId,
      SiteIds: [SiteId],
    })),
    getField: "Sites",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#createSite-property
  create: {
    method: "createSite",
    pickCreated: ({ payload }) => pipe(get("Site")),
    isInstanceUp: pipe(eq(get("State"), "AVAILABLE")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#updateSite-property
  update: {
    method: "updateSite",
    filterParams: ({ payload, live }) =>
      pipe(
        payload,
        defaultsDeep(pipe(live, pick(["SiteId", "GlobalNetworkId"])))
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#deleteSite-property
  destroy: {
    method: "deleteSite",
    pickId: pipe(pick(["GlobalNetworkId", "SiteId"])),
  },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkManager.html#getSites-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "GlobalNetwork", group: "NetworkManager" },
        pickKey: pipe(pick(["GlobalNetworkId"])),
        method: "getSites",
        getParam: "Sites",
        config,
      },
      client.getListWithParent
    ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { globalNetwork },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(globalNetwork);
      }),
      () => otherProps,
      defaultsDeep({
        GlobalNetworkId: getField(globalNetwork, "GlobalNetworkId"),
        Tags: buildTags({ config, namespace, name, UserTags: Tags }),
      })
    )(),
});
