import assert from "node:assert";
import rubico from "rubico";
const { map, tap, pipe, get, pick, assign, switchCase, eq, and } = rubico;
import rubicoX from "rubico/x/index.js";
const { pluck, unless, isEmpty, first, when, append, identity, find, last } =
  rubicoX;
import {
  createEndpoint,
  compareAws,
  replaceRegion,
  replaceRegionAll,
  replaceOwner,
} from "../AwsCommon.js";

const createEC2 = () => createEndpoint("ec2", "EC2");
export { createEC2 };

const getTargetTags = pipe([get("TagSpecifications"), first, get("Tags")]);

export const compareEC2 = compareAws({
  getTargetTags,
  omitTargetKey: "TagSpecifications",
});

export const buildAvailabilityZone = pipe([
  get("AvailabilityZone"),
  last,
  (az) => () => "`${config.region}" + az + "`",
]);

export const findDefaultWithVpcDependency = ({ resources, dependencies }) =>
  pipe([
    tap(() => {
      assert(resources);
      assert(dependencies);
      assert(dependencies.vpc);
    }),
    () => resources,
    find(
      and([
        get("isDefault"),
        eq(get("live.VpcId"), get("vpc.live.VpcId")(dependencies)),
      ])
    ),
  ])();

export const replacePeeringInfo = ({ resourceType, providerConfig }) =>
  pipe([
    get(resourceType),
    assign({
      OwnerId: pipe([get("OwnerId"), replaceOwner({ providerConfig })]),
      Region: pipe([get("Region"), replaceRegionAll({ providerConfig })]),
    }),
  ]);

export const assignIpamRegion = ({ providerConfig }) =>
  assign({
    IpamRegion: pipe([get("IpamRegion"), replaceRegion({ providerConfig })]),
  });

export const getResourceNameFromTag =
  () =>
  ({ Tags }) =>
    pipe([
      () => Tags,
      find(eq(get("Key"), "Name")),
      when(
        isEmpty,
        pipe([
          () => Tags,
          find(eq(get("Key"), "aws:cloudformation:logical-id")),
        ])
      ),
      get("Value"),
    ])();

export const findDependenciesVpc = ({ live }) => ({
  type: "Vpc",
  group: "EC2",
  ids: [live.VpcId],
});

export const findDependenciesSubnet = ({ live }) => ({
  type: "Subnet",
  group: "EC2",
  ids: pipe([() => live, get("Associations"), pluck("SubnetId")])(),
});

export const imageDescriptionFromId =
  ({ config }) =>
  ({ ImageId }) =>
    pipe([
      tap(() => {
        assert(config);
        assert(ImageId);
      }),
      () => ({ ImageIds: [ImageId] }),
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeImages-property
      createEC2()(config)().describeImages,
      get("Images"),
      first,
      pick(["Description"]),
      tap((params) => {
        assert(true);
      }),
    ])();

export const fetchImageIdFromDescription = ({ config }) =>
  pipe([
    tap((params) => {
      assert(config);
    }),
    unless(isEmpty, ({ Description }) =>
      pipe([
        tap(() => {
          assert(Description);
        }),
        // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeImages-property
        () => ({
          Filters: [
            {
              Name: "description",
              Values: [Description],
            },
          ],
        }),
        createEC2()(config)().describeImages,
        get("Images"),
        first,
        get("ImageId"),
        tap((ImageId) => {
          assert(ImageId, `no ImageId for description ${Description}`);
        }),
      ])()
    ),
  ]);

export const assignUserDataToBase64 = when(
  get("UserData"),
  assign({
    UserData: ({ UserData }) =>
      Buffer.from(UserData, "utf-8").toString("base64"),
  })
);

export const appendCidrSuffix = ({
  DestinationCidrBlock,
  DestinationIpv6CidrBlock,
}) =>
  pipe([
    switchCase([
      () => DestinationCidrBlock,
      append(`::${DestinationCidrBlock}`),
      () => DestinationIpv6CidrBlock,
      append(`::${DestinationIpv6CidrBlock}`),
      identity, // Vpc Endpoint
    ]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createTags-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe([(Tags) => ({ Resources: [id], Tags }), endpoint().createTags]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteTags-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe([
      map((Key) => ({ Key })),
      (Tags) => ({ Resources: [id], Tags }),
      endpoint().deleteTags,
    ]);

export const getLaunchTemplateIdFromTags = pipe([
  tap((live) => {
    assert(live);
  }),
  get("Tags"),
  find(eq(get("Key"), "aws:ec2launchtemplate:id")),
  get("Value"),
]);
