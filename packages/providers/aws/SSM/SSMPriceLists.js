// The prices of AWS that scripts/fetchPrices.js writes in SSMPrices.json
export default [
  {
    offer: "AWSSystemsManager",
    words: /PS-Advanced-Param/,
    rules: [
      {
        usage: /^PS-Advanced-Param-Tier1$/,
        toPath: () => ["hour", "SsmAdvancedParameter"],
      },
    ],
  },
];
