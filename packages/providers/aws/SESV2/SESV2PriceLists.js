// The prices of AWS that scripts/fetchPrices.js writes in SESV2Prices.json
export default [
  {
    offer: "AmazonSES",
    words: /DIP-/,
    rules: [
      { usage: /^DIP-Hours$/, toPath: () => ["month", "SesDedicatedIp"] },
      {
        usage: /^DIP-Managed-Acc-Sub-Hours$/,
        toPath: () => ["month", "SesManagedIpSubscription"],
      },
    ],
  },
];
