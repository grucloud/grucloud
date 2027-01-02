// The prices of AWS that scripts/fetchPrices.js writes in OpenSearchServerlessPrices.json
export default [
  {
    offer: "AmazonES",
    words: /OCU/,
    rules: [
      {
        usage: /^IndexingOCU$/,
        toPath: () => ["hour", "Indexing"],
      },
      {
        usage: /^SearchOCU$/,
        toPath: () => ["hour", "Search"],
      },
    ],
  },
];
