// The prices of AWS that scripts/fetchPrices.js writes in StorageGatewayPrices.json
export default [
  {
    offer: "AWSStorageGateway",
    words: /Gateway-Hrs/,
    rules: [
      {
        usage: /^Gateway-Hrs$/,
        operation: /^FileFSxWindowsGatewaySoftware$/,
        toPath: () => ["hour", "FsxFileGateway"],
      },
    ],
  },
];
