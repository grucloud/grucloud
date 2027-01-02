// The prices of AWS that scripts/fetchPrices.js writes in DirectoryServicePrices.json
export default [
  {
    offer: "AWSDirectoryService",
    words: /SimpleAD|MicrosoftAD|SharedMsftAD/,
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
      // For each account which uses the directory
      {
        usage: /^SharedMsftAD-Usage$/,
        toPath: () => ["hour", "SharedMicrosoftAD", "Enterprise"],
      },
      {
        usage: /^Std-SharedMsftAD-Usage$/,
        toPath: () => ["hour", "SharedMicrosoftAD", "Standard"],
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
