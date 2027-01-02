import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../AppRunnerSpec.js";

const { hour, month } = readPrices("AppRunner");
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const service = ({ source, ...others }) => ({
  type: "Service",
  properties: {
    InstanceConfiguration: { Cpu: "1024", Memory: "2048" },
    SourceConfiguration: source,
  },
  ...others,
});

const MANUAL = { AutoDeploymentsEnabled: false };

const memory = hour.AppRunnerMemory * 2;

describe("AppRunnerPrices", () => {
  it("Service, for the memory of its instance", () => {
    assertPriced({ ...service({ source: MANUAL }), expected: [memory * 730] });
    assertPriced({
      type: "Service",
      properties: { SourceConfiguration: MANUAL },
      expected: [memory * 730],
    });
    assertPriced({
      type: "Service",
      properties: {
        InstanceConfiguration: { Memory: "4 GB" },
        SourceConfiguration: MANUAL,
      },
      expected: [memory * 730 * 2],
    });
  });

  it("has the provisioned instances of its auto scaling configuration", () => {
    assertPriced({
      ...service({
        source: MANUAL,
        dependencies: () => ({
          autoScalingConfiguration: { getProperties: () => ({ MinSize: 3 }) },
        }),
      }),
      expected: [memory * 730 * 3],
    });
  });

  it("has the monthly fee of the automatic deployments", () => {
    assertPriced({
      ...service({ source: { CodeRepository: {} } }),
      expected: [memory * 730, month.AppRunnerDeployment],
    });
    assertMinimum({
      ...service({ source: { CodeRepository: {} } }),
      expected: [memory / 3600, month.AppRunnerDeployment],
    });
  });

  it("does not have them for a public image", () => {
    assertPriced({
      ...service({
        source: { ImageRepository: { ImageRepositoryType: "ECR_PUBLIC" } },
      }),
      expected: [memory * 730],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "AutoScalingConfiguration",
        "Connection",
        "CustomDomain",
        "ObservabilityConfiguration",
        "VpcConnector",
        "VpcIngressConnection",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
