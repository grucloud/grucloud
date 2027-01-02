import { describe, it } from "node:test";
import { forEach, map, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../AutoScalingSpec.js";

const { hour, month } = readPrices("EC2");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const instance = hour.Instance["t3.micro"];

const MAPPINGS = [
  { DeviceName: "/dev/xvda", Ebs: { VolumeSize: 30, VolumeType: "gp3" } },
];

const LAUNCH = { InstanceType: "t3.micro", BlockDeviceMappings: MAPPINGS };

const toDependency = (properties) => ({ getProperties: () => properties });

const group = ({ dependencies, ...properties }) => ({
  type: "AutoScalingGroup",
  properties: { MinSize: 1, MaxSize: 4, DesiredCapacity: 2, ...properties },
  dependencies: () => pipe(dependencies, map(toDependency)),
});

const withTemplate = ({ launch, ...properties }) =>
  group({
    dependencies: {
      launchTemplate: { LaunchTemplateData: { ...LAUNCH, ...launch } },
    },
    ...properties,
  });

const withConfiguration = (launch) =>
  group({ dependencies: { launchConfiguration: { ...LAUNCH, ...launch } } });

const volumes = month.Volume.gp3 * 60;

const TWO_INSTANCES = [instance * 730 * 2, volumes];

// Spot and dedicated instances
const UNKNOWN = [
  withTemplate({ launch: { InstanceMarketOptions: { MarketType: "spot" } } }),
  withTemplate({ launch: { Placement: { Tenancy: "dedicated" } } }),
  withConfiguration({ SpotPrice: "0.01" }),
  withConfiguration({ PlacementTenancy: "dedicated" }),
];

describe("AutoScalingPrices", () => {
  it("AutoScalingGroup, for the instances and the volumes of its launch template", () => {
    assertPriced({ ...withTemplate({}), expected: TWO_INSTANCES });
  });

  it("has the ones of its launch configuration", () => {
    assertPriced({ ...withConfiguration({}), expected: TWO_INSTANCES });
  });

  it("is billed for 1 minute at least", () => {
    assertMinimum({
      ...withTemplate({}),
      expected: [instance / 30, volumes / 730 / 60],
    });
  });

  it("starts with its minimum size by default", () => {
    assertPriced({
      ...withTemplate({ DesiredCapacity: undefined }),
      expected: [instance * 730, volumes / 2],
    });
  });

  it("is free without instances", () => {
    assertPriced({ ...withTemplate({ DesiredCapacity: 0 }), expected: [] });
    assertPriced({ type: "AutoScalingGroup", expected: [] });
  });

  it("does not know the price of the Spot and the dedicated instances", () =>
    pipe(
      UNKNOWN,
      forEach((input) => assertMonthly({ ...input, expected: [NaN, volumes] }))
    ));

  it("does not know the one of a mixed policy, nor of an unknown template", () => {
    assertMonthly({
      ...withTemplate({ MixedInstancesPolicy: {} }),
      expected: [NaN],
    });
    assertMonthly({ ...group({ dependencies: {} }), expected: [NaN, NaN] });
  });

  it("has free resources", () =>
    pipe(
      [
        "AutoScalingAttachment",
        "LaunchConfiguration",
        "Notification",
        "Policy",
        "ScheduledAction",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
