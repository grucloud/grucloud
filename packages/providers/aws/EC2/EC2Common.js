import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  eq,
  find,
  first,
  get,
  identity,
  isEmpty,
  last,
  map,
  maxBy,
  objOf,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
  unless,
  when,
  replace,
} from "riocuru";
import createLogger from "@grucloud/core/logger.js";
import {
  createEndpoint,
  compareAws,
  replaceRegion,
  replaceRegionAll,
  replaceOwner,
} from "../AwsCommon.js";

const logger = createLogger({ prefix: "EC2Common" });

const createEC2 = () =>
  createEndpoint({ packageName: "ec2", entryPoint: "EC2" });
export { createEC2 };

const getTargetTags = pipe(get("TagSpecifications"), first, get("Tags"));

export const compareEC2 = compareAws({
  getTargetTags,
  omitTargetKey: "TagSpecifications",
});

export const buildAvailabilityZone = pipe(
  get("AvailabilityZone"),
  last,
  (az) => () => "`${config.region}" + az + "`"
);

export const findDefaultWithVpcDependency = ({ resources, dependencies }) =>
  pipe(
    tap(() => {
      assert(resources);
      assert(dependencies);
      assert(dependencies.vpc);
    }),
    () => resources,
    find(
      and(
        get("isDefault"),
        eq(get("live.VpcId"), pipe(dependencies, get("vpc.live.VpcId")))
      )
    )
  )();

export const replacePeeringInfo = ({ resourceType, providerConfig }) =>
  pipe(
    get(resourceType),
    assign({
      OwnerId: pipe(get("OwnerId"), replaceOwner({ providerConfig })),
      Region: pipe(get("Region"), replaceRegionAll({ providerConfig })),
    })
  );

export const assignIpamRegion = ({ providerConfig }) =>
  assign({
    IpamRegion: pipe(get("IpamRegion"), replaceRegion({ providerConfig })),
  });

export const getResourceNameFromTag =
  () =>
  ({ Tags }) =>
    pipe(
      () => Tags,
      find(eq(get("Key"), "Name")),
      when(
        isEmpty,
        pipe(() => Tags, find(eq(get("Key"), "aws:cloudformation:logical-id")))
      ),
      get("Value")
    )();

export const findDependenciesVpc = ({ live }) => ({
  type: "Vpc",
  group: "EC2",
  ids: [live.VpcId],
});

export const findDependenciesSubnet = ({ live }) => ({
  type: "Subnet",
  group: "EC2",
  ids: pipe(() => live, get("Associations"), pluck("SubnetId"))(),
});

// "Amazon Linux 2 AMI 2.0.20220606.1 arm64 HVM gp2" => "Amazon Linux 2 AMI * arm64 HVM gp2"
const replaceImageVersion = replace(/(\d+\.)*20\d{6}(\.\d+)*|20\d{2}-\d{2}-\d{2}/g,
  "*"
);

export const imageDescriptionFromId =
  ({ config }) =>
  ({ ImageId }) =>
    pipe(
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
      when(
        get("Description"),
        assign({ Description: pipe(get("Description"), replaceImageVersion) })
      )
    )();

// The ECS agent of an instance needs the network to stop the containers:
// without it, the service stays in the DRAINING status.
// The ingress rules matter too: the agent may go through a VPC endpoint, which has a security group.
// The nodes of an EKS node group need it too: their pods are evicted first.
export const destroyAfterNetworkUsers = ["ECS::Service", "EKS::NodeGroup"];

// Anybody can publish an image with the description of another one:
// the images of these owners are searched first.
// 099720109477 is Canonical
const imageOwners = ["self", "amazon", "099720109477"];

const findNewestImage = ({ describeImages }) =>
  pipe(
    ({ Description, Owners }) => ({
      Owners,
      // AWS hides the deprecated images, some after 3 months only
      IncludeDeprecated: true,
      Filters: [
        { Name: "description", Values: [Description] },
        { Name: "state", Values: ["available"] },
      ],
    }),
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeImages-property
    describeImages,
    get("Images", []),
    maxBy("CreationDate")
  );

// The image with this description, or its newest version when AWS has removed it.
export const fetchImageIdFromDescription = ({
  config,
  describeImages = (params) => createEC2()(config)().describeImages(params),
}) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    unless(isEmpty, ({ Description }) =>
      pipe(
        tap(() => {
          assert(Description);
        }),
        () => ({ Description, Owners: imageOwners }),
        findNewestImage({ describeImages }),
        // AWS has removed it: its newest version
        when(
          isEmpty,
          pipe(
            () => Description,
            all({
              Description: replaceImageVersion,
              Owners: () => imageOwners,
            }),
            findNewestImage({ describeImages })
          )
        ),
        // The image of another owner
        when(
          isEmpty,
          pipe(() => ({ Description }), findNewestImage({ describeImages }))
        ),
        tap((image) => {
          assert(image, `no ImageId for description ${Description}`);
          logger.info(
            `image '${Description}': ${image.ImageId} '${image.Description}'`
          );
        }),
        get("ImageId")
      )()
    )
  );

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
  pipe(
    switchCase(
      () => DestinationCidrBlock,
      append(`::${DestinationCidrBlock}`),
      () => DestinationIpv6CidrBlock,
      append(`::${DestinationIpv6CidrBlock}`),
      identity // Vpc Endpoint
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createTags-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe((Tags) => ({ Resources: [id], Tags }), endpoint().createTags);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteTags-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe(
      map(objOf("Key")),
      (Tags) => ({ Resources: [id], Tags }),
      endpoint().deleteTags
    );

export const getLaunchTemplateIdFromTags = pipe(
  tap((live) => {
    assert(live);
  }),
  get("Tags"),
  find(eq(get("Key"), "aws:ec2launchtemplate:id")),
  get("Value")
);
