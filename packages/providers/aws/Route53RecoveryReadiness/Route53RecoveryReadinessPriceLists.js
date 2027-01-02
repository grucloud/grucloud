// The prices of AWS that scripts/fetchPrices.js writes in Route53RecoveryReadinessPrices.json
export default [
  {
    offer: "AWSR53AppRecoveryController",
    // The same prices everywhere
    region: "aws-other",
    words: /ReadinessCheck-Hours/,
    rules: [
      {
        usage: /^Global-ReadinessCheck-Hours$/,
        toPath: () => ["hour", "ReadinessCheck"],
      },
    ],
  },
];
