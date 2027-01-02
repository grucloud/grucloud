// What the delivery into a VPC costs, without the data
// https://aws.amazon.com/firehose/pricing
import { flatMap, get, isEmpty, pipe, size, switchCase, values } from "riocuru";

const deliveryItems = (subnets) => [
  {
    name: "VPC delivery",
    hour: ["FirehoseVpcDelivery"],
    quantity: pipe(subnets, size),
  },
];

// Any destination can be in a VPC. Each subnet is in its own availability zone.
// cost: cost.costOf(deliveryStreamItems)
export const deliveryStreamItems = pipe(
  values,
  flatMap(get("VpcConfiguration.SubnetIds", [])),
  switchCase(isEmpty, [], deliveryItems)
);
