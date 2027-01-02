// The prices of AWS that scripts/fetchPrices.js writes in OSISPrices.json
export default [
  {
    offer: "AmazonES",
    words: /IngestionOCU/,
    rules: [
      { usage: /^IngestionOCU$/, toPath: () => ["hour", "IngestionUnit"] },
    ],
  },
];
