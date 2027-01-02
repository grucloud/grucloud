// The prices of AWS that scripts/fetchPrices.js writes in SyntheticsPrices.json
export default [
  {
    offer: "AmazonCloudWatch",
    words: /CW:Canary-runs/,
    rules: [
      // For each run, whose number in a month is the quantity. The free ones are in "Global-CW:Canary-runs".
      { usage: /^CW:Canary-runs$/, toPath: () => ["month", "CanaryRun"] },
    ],
  },
];
