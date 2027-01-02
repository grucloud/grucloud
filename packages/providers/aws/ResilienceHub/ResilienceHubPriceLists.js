// The prices of AWS that scripts/fetchPrices.js writes in ResilienceHubPrices.json
export default [
  {
    offer: "AWSResilienceHub",
    words: /PaidTierApplication/,
    rules: [
      {
        usage: /^PaidTierApplication$/,
        toPath: () => ["month", "ResilienceHubApp"],
      },
    ],
  },
];
