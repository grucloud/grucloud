// What the policies cost, without the resources that they create in the accounts
// https://aws.amazon.com/firewall-manager/pricing

// cost: cost.costOf(policyItems)
export const policyItems = () => [{ name: "policy", month: ["FmsPolicy"] }];
