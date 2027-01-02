// What the response plans cost, without their messages
// https://aws.amazon.com/systems-manager/pricing

// cost: cost.costOf(responsePlanItems)
export const responsePlanItems = () => [
  { name: "response plan", month: ["ResponsePlan"] },
];
