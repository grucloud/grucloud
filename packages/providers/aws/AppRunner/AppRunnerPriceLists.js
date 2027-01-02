// The prices of AWS that scripts/fetchPrices.js writes in AppRunnerPrices.json
export default [
  {
    offer: "AWSAppRunner",
    words: /Provisioned-GB-hours|AutomaticDeployment/,
    rules: [
      {
        usage: /^AppRunner-Provisioned-GB-hours$/,
        toPath: () => ["hour", "AppRunnerMemory"],
      },
      {
        usage: /^AppRunner-AutomaticDeployment$/,
        toPath: () => ["month", "AppRunnerDeployment"],
      },
    ],
  },
];
