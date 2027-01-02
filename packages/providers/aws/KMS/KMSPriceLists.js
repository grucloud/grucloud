// The prices of AWS that scripts/fetchPrices.js writes in KMSPrices.json
export default [
  {
    offer: "awskms",
    words: /KMS-Keys/,
    rules: [{ usage: /^KMS-Keys$/, toPath: () => ["month", "Key"] }],
  },
];
