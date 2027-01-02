import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../FirehoseSpec.js";

const { FirehoseVpcDelivery } = readPrices("Firehose").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "DeliveryStream";

describe("FirehosePrices", () => {
  it("DeliveryStream, for each subnet of its destination", () => {
    assertPriced({
      type,
      properties: {
        DeliveryStreamType: "DirectPut",
        AmazonopensearchserviceDestinationConfiguration: {
          VpcConfiguration: { SubnetIds: ["subnet-1", "subnet-2"] },
        },
      },
      expected: [FirehoseVpcDelivery * 730 * 2],
    });
  });

  it("is free without VPC", () => {
    assertPriced({
      type,
      properties: {
        DeliveryStreamType: "DirectPut",
        ExtendedS3DestinationConfiguration: { Prefix: "logs" },
      },
      expected: [],
    });
  });
});
