// What the keys cost, without their requests
// https://aws.amazon.com/kms/pricing

// A replica has the price of a key.
// cost: cost.costOf(keyItems)
export const keyItems = () => [{ name: "key", month: ["Key"] }];
