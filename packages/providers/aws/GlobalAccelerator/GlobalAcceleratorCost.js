// What an accelerator costs, enabled or not: AWS bills each partial hour as a full one
// https://aws.amazon.com/global-accelerator/pricing

// cost: cost.costOf(acceleratorItems)
export const acceleratorItems = () => [
  { name: "accelerator", hour: ["Accelerator"] },
];
