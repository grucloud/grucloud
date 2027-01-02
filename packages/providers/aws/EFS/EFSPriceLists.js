// The prices of AWS that scripts/fetchPrices.js writes in EFSPrices.json
export default [
  {
    offer: "AmazonEFS",
    words: /ProvisionedTP/,
    rules: [
      {
        usage: /^ProvisionedTP-MiBpsHrs$/,
        toPath: () => ["month", "EfsThroughput"],
      },
    ],
  },
];
