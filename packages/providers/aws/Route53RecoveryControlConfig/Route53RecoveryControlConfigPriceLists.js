// The prices of AWS that scripts/fetchPrices.js writes in Route53RecoveryControlConfigPrices.json
export default [
  {
    offer: "AWSR53AppRecoveryController",
    // The same prices everywhere
    region: "aws-other",
    words: /Cluster-Hours/,
    rules: [
      { usage: /^Global-Cluster-Hours$/, toPath: () => ["hour", "Cluster"] },
    ],
  },
];
