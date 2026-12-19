import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, not, map, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isEmpty, find } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags, findNameInTags, replaceRegion } from "../AwsCommon.js";
import { tagResource, untagResource, assignIpamRegion } from "./EC2Common.js";

const findId = () => pipe([get("IpamId")]);

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe([
      () => [
        findNameInTags({}),
        get("Description"),
        // TODO add region ?
        () => "ipam",
      ],
      map((fn) => fn(live)),
      find(not(isEmpty)),
      tap((params) => {
        assert(true);
      }),
    ])();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2Ipam = ({ compare }) => ({
  type: "Ipam",
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes: ["InvalidIpamId.NotFound"],
  findName,
  findId,
  omitProperties: [
    "IpamArn",
    "IpamId",
    "PublicDefaultScopeId",
    "PrivateDefaultScopeId",
    "ScopeCount",
    "OwnerId",
    "State",
    "DefaultResourceDiscoveryAssociationId",
    "DefaultResourceDiscoveryId",
    "ResourceDiscoveryAssociationCount",
  ],
  filterLive: ({ providerConfig }) =>
    pipe([
      assignIpamRegion({ providerConfig }),
      assign({
        OperatingRegions: pipe([
          get("OperatingRegions"),
          map(
            assign({
              RegionName: pipe([
                get("RegionName"),
                replaceRegion({ providerConfig }),
              ]),
            })
          ),
        ]),
      }),
    ]),
  getById: {
    pickId: pipe([({ IpamId }) => ({ IpamIds: [IpamId] })]),
    method: "describeIpams",
    getField: "Ipams",
  },
  getList: {
    method: "describeIpams",
    getParam: "Ipams",
  },
  create: {
    method: "createIpam",
    pickCreated: ({ payload }) => pipe([get("Ipam")]),
    isInstanceUp: eq(get("State"), "create-complete"),
  },
  destroy: {
    method: "deleteIpam",
    pickId: pipe([pick(["IpamId"]), defaultsDeep({ Cascade: true })]),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        TagSpecifications: [
          {
            ResourceType: "ipam",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
    ])(),
});
