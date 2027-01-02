// The prices of AWS that scripts/fetchPrices.js writes in WAFv2Prices.json
export default [
  {
    offer: "awswaf",
    words: /WebACLV2|RuleV2/,
    rules: [
      { usage: /^WebACLV2$/, toPath: () => ["month", "WebAcl"] },
      { usage: /^RuleV2$/, toPath: () => ["month", "WafRule"] },
    ],
  },
];
