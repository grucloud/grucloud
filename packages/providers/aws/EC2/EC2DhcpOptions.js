import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, and, switchCase, or, not, map, assign } =
  rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, size, isDeepEqual, append, find, isEmpty } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe([
    get("DhcpOptionsId"),
    tap((DhcpOptionsId) => {
      assert(DhcpOptionsId);
    }),
  ]);

const domainNameByRegion = pipe([
  tap(({ region }) => {
    assert(region);
  }),
  switchCase([
    eq(get("region"), "us-east-1"),
    () => "ec2.internal",
    pipe([get("region"), append(".compute.internal")]),
  ]),
]);

const managedByOther = ({ config }) =>
  pipe([
    tap((params) => {
      assert(config);
    }),
    or([
      and([
        pipe([get("Tags"), isEmpty]),
        pipe([
          get("DhcpConfigurations"),
          and([
            eq(size, 2),
            pipe([
              find(eq(get("Key"), "domain-name")),
              ({ Values }) => isDeepEqual(Values, [domainNameByRegion(config)]),
            ]),
            pipe([
              find(eq(get("Key"), "domain-name-servers")),
              ({ Values }) => isDeepEqual(Values, ["AmazonProvidedDNS"]),
            ]),
          ]),
        ]),
      ]),
      not(eq(get("OwnerId"), config.accountId())),
    ]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkDhcpOptions.html
export const EC2DhcpOptions = ({ compare }) => ({
  type: "DhcpOptions",
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes: [
    "InvalidDhcpOptionID.NotFound",
    "InvalidDhcpOptionsID.NotFound",
  ],
  omitProperties: ["DhcpOptionsId", "OwnerId"],
  findName: findNameInTagsOrId({ findId }),
  findId,
  cannotBeDeleted: managedByOther,
  managedByOther: managedByOther,
  getById: {
    pickId: pipe([
      tap(({ DhcpOptionsId }) => {
        assert(DhcpOptionsId);
      }),
      ({ DhcpOptionsId }) => ({ DhcpOptionsIds: [DhcpOptionsId] }),
    ]),
    method: "describeDhcpOptions",
    decorate: ({ endpoint }) =>
      pipe([
        tap((params) => {
          assert(endpoint);
        }),
      ]),
  },
  getList: {
    method: "describeDhcpOptions",
    getParam: "DhcpOptions",
    decorate: ({ endpoint, getById }) =>
      pipe([
        assign({
          DhcpConfigurations: pipe([
            get("DhcpConfigurations"),
            map(
              assign({
                Values: pipe([get("Values"), map(pipe([get("Value")]))]),
              })
            ),
          ]),
        }),
      ]),
  },
  create: {
    method: "createDhcpOptions",
    pickCreated: ({ payload }) => pipe([get("DhcpOptions")]),
  },
  destroy: {
    method: "deleteDhcpOptions",
    pickId: pipe([
      tap(({ DhcpOptionsId }) => {
        assert(DhcpOptionsId);
      }),
      pick(["DhcpOptionsId"]),
    ]),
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
      tap((params) => {
        assert(true);
      }),
      () => otherProps,
      defaultsDeep({
        TagSpecifications: [
          {
            ResourceType: "dhcp-options",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
      tap((params) => {
        assert(true);
      }),
    ])(),
});
