// The prices of AWS that scripts/fetchPrices.js writes in CloudHSMV2Prices.json
export default [
  {
    offer: "CloudHSM",
    words: /CloudHSMv2Usage/,
    rules: [
      // CloudHSMUsage and CloudHSMUpfront are for the former service.
      {
        usage: /^CloudHSMv2Usage$/,
        toPath: () => ["hour", "hsm1.medium"],
      },
      {
        usage: /^CloudHSMv2Usage-hsm2m\.m$/,
        toPath: () => ["hour", "hsm2m.medium"],
      },
    ],
  },
];
