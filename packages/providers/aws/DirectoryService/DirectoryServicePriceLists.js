// The prices of AWS that scripts/fetchPrices.js writes in DirectoryServicePrices.json
export default [
  {
    offer: "AWSDirectoryService",
    words: /SimpleAD|MicrosoftAD/,
    rules: [
      // For each domain controller
      {
        usage: /^MicrosoftAD-DC-Usage$/,
        toPath: () => ["hour", "MicrosoftAD", "Enterprise"],
      },
      {
        usage: /^Std-MicrosoftAD-DC-Usage$/,
        toPath: () => ["hour", "MicrosoftAD", "Standard"],
      },
      // For the whole directory
      {
        usage: /^Small-SimpleAD-Usage$/,
        toPath: () => ["hour", "SimpleAD", "Small"],
      },
      {
        usage: /^Large-SimpleAD-Usage$/,
        toPath: () => ["hour", "SimpleAD", "Large"],
      },
    ],
  },
];
