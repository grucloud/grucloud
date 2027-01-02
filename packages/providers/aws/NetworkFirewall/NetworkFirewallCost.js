// What a firewall costs: an endpoint in each of its subnets
// https://aws.amazon.com/network-firewall/pricing
import { all, flatten, get, pipe, switchCase } from "riocuru";
import { dependencyProperties, subnetCount } from "../AwsCost.js";

const endpointItem = (context) => ({
  name: "endpoints",
  hour: ["Firewall", "endpoint"],
  quantity: subnetCount(context),
});

const inspectionItem = (price) => (context) => [
  {
    name: "advanced inspection",
    hour: ["Firewall", price],
    quantity: subnetCount(context),
  },
];

const toPolicy = dependencyProperties("firewallPolicy");

const inspectsTls = pipe(
  toPolicy,
  get("FirewallPolicy.TLSInspectionConfigurationArn")
);

// The inspection of TLS is an addition. Without the policy in the infrastructure code, it is not known.
const inspectionItems = switchCase(
  inspectsTls,
  inspectionItem("advancedInspection"),
  toPolicy,
  [],
  inspectionItem("unknown")
);

// cost: cost.costWith(firewallItems)
export const firewallItems = (context) => () =>
  pipe(context, all([endpointItem, inspectionItems]), flatten);
