// The prices of AWS that scripts/fetchPrices.js writes in SSMIncidentsPrices.json
export default [
  {
    offer: "AWSSystemsManager",
    words: /IM-ResponsePlan/,
    rules: [
      {
        usage: /^IM-ResponsePlan-Months-Tier1$/,
        toPath: () => ["month", "ResponsePlan"],
      },
    ],
  },
];
