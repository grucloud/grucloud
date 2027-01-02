// The prices of AWS that scripts/fetchPrices.js writes in SecretsManagerPrices.json
export default [
  {
    offer: "AWSSecretsManager",
    words: /AWSSecretsManager-Secrets/,
    rules: [
      {
        usage: /^AWSSecretsManager-Secrets$/,
        toPath: () => ["month", "Secret"],
      },
    ],
  },
];
