// The prices of AWS that scripts/fetchPrices.js writes in KeyspacesPrices.json
export default [
  {
    offer: "AmazonMCS",
    words: /CapacityUnit-Hrs/,
    rules: [
      {
        usage: /^ReadCapacityUnit-Hrs$/,
        toPath: () => ["hour", "KeyspacesReadUnit"],
      },
      {
        usage: /^WriteCapacityUnit-Hrs$/,
        toPath: () => ["hour", "KeyspacesWriteUnit"],
      },
    ],
  },
];
