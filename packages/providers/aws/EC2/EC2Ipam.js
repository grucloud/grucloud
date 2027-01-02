import {
  applyTo,
  defaultsDeep,
  eq,
  evolve,
  find,
  get,
  map,
  pick,
  pipe,
  isNotEmpty,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags, findNameInTags, replaceRegion } from "../AwsCommon.js";
import { tagResource, untagResource, assignIpamRegion } from "./EC2Common.js";
import { ipamItems } from "./EC2NetworkCost.js";

const findId = () => pipe(get("IpamId"));

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => [
        findNameInTags({}),
        get("Description"),
        // TODO add region ?
        () => "ipam",
      ],
      map(applyTo(live)),
      find(isNotEmpty)
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2Ipam = ({ compare, cost }) => ({
  type: "Ipam",
  cost: cost.costOf(ipamItems),
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes: ["InvalidIpamId.NotFound"],
  findName,
  findId,
  omitProperties: ["IpamArn", "IpamId"],
  filterLive: ({ providerConfig }) =>
    pipe(
      assignIpamRegion({ providerConfig }),
      evolve({
        OperatingRegions: map(
          evolve({
            RegionName: replaceRegion({ providerConfig }),
          })
        ),
      })
    ),
  getById: {
    pickId: pipe(({ IpamId }) => ({ IpamIds: [IpamId] })),
    method: "describeIpams",
    getField: "Ipams",
  },
  getList: {
    method: "describeIpams",
    getParam: "Ipams",
  },
  create: {
    method: "createIpam",
    pickCreated: ({ payload }) => pipe(get("Ipam")),
    isInstanceUp: eq(get("State"), "create-complete"),
  },
  destroy: {
    method: "deleteIpam",
    pickId: pipe(pick(["IpamId"]), defaultsDeep({ Cascade: true })),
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
    pipe(
      () => otherProps,
      defaultsDeep({
        TagSpecifications: [
          {
            ResourceType: "ipam",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});
