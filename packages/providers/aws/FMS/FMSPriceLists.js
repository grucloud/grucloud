// The prices of AWS that scripts/fetchPrices.js writes in FMSPrices.json
export default [
  {
    offer: "AWSFMS",
    words: /Policy/,
    rules: [{ usage: /^Policy$/, toPath: () => ["month", "FmsPolicy"] }],
  },
];
