import {
  append,
  applyTo,
  defaultsDeep,
  eq,
  find,
  get,
  map,
  pick,
  pipe,
  prepend,
  switchCase,
  isNotEmpty,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags, findNameInTags } from "../AwsCommon.js";
import { tagResource, untagResource, assignIpamRegion } from "./EC2Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => [
        findNameInTags({}),
        get("Description"),
        // TODO add locale ?
        () => "ipam-scope",
      ],
      map(applyTo(live)),
      find(isNotEmpty)
    )();

const findId = () => pipe(get("IpamScopeId"));

const managedByOther = () => get("IsDefault");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2IpamScope = ({ compare, cost }) => ({
  type: "IpamScope",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes: ["InvalidIpamScopeId.NotFound"],
  findName: ({ lives, config }) =>
    pipe(
      switchCase(
        get("IsDefault"),
        (live) =>
          pipe(
            lives.getByType({
              type: "Ipam",
              group: "EC2",
              providerName: config.providerName,
            }),
            find(eq(get("live.IpamArn"), live.IpamArn)),
            get("name", live.IpamArn),

            prepend(`ipam-scope::default::`),
            append(live.IpamScopeType)
          )(),
        findName({ lives, config })
      )
    ),
  findId,
  cannotBeDeleted: managedByOther,
  managedByOther,
  omitProperties: ["IpamId", "IpamScopeId", "IpamScopeArn", "IpamArn"],
  filterLive: ({ providerConfig }) =>
    pipe(assignIpamRegion({ providerConfig })),
  dependencies: {
    ipam: {
      type: "Ipam",
      group: "EC2",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "Ipam",
              group: "EC2",
              providerName: config.providerName,
            }),
            find(eq(get("live.IpamArn"), live.IpamArn)),
            get("id")
          )(),
    },
  },
  getById: {
    pickId: pipe(({ IpamScopeId }) => ({ IpamScopeIds: [IpamScopeId] })),
    method: "describeIpamScopes",
    getField: "IpamScopes",
  },
  getList: {
    method: "describeIpamScopes",
    getParam: "IpamScopes",
  },
  create: {
    method: "createIpamScope",
    pickCreated: ({ payload }) => pipe(get("IpamScope")),
    isInstanceUp: eq(get("State"), "create-complete"),
  },
  destroy: {
    method: "deleteIpamScope",
    pickId: pipe(pick(["IpamScopeId"])),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { ipam },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        IpamId: getField(ipam, "IpamId"),
        TagSpecifications: [
          {
            ResourceType: "ipam-scope",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});
