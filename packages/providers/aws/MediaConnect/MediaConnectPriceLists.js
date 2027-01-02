// The prices of AWS that scripts/fetchPrices.js writes in MediaConnectPrices.json
export default [
  {
    offer: "AWSMediaConnect",
    words: /RunningFlow/,
    rules: [
      {
        usage: /Usage-Hours$/,
        operation: /^RunningFlow$/,
        toPath: () => ["hour", "MediaConnectFlow", "MEDIUM"],
      },
      {
        usage: /Usage-Hours$/,
        operation: /^RunningFlow_LargeInstance$/,
        toPath: () => ["hour", "MediaConnectFlow", "LARGE"],
      },
    ],
  },
];
