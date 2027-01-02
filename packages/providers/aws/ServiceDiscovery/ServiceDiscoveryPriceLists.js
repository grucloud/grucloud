// The prices of AWS that scripts/fetchPrices.js writes in ServiceDiscoveryPrices.json
export default [
  {
    offer: "AWSCloudMap",
    words: /Cloud-Map-Resources/,
    rules: [
      {
        usage: /^Cloud-Map-Resources$/,
        toPath: () => ["month", "ServiceDiscoveryInstance"],
      },
    ],
  },
];
