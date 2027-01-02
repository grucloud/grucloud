// The prices of AWS that scripts/fetchPrices.js writes in GluePrices.json
export default [
  {
    offer: "AWSGlue",
    words: /DEVED-DPU-Hour/,
    rules: [
      { usage: /^DEVED-DPU-Hour$/, toPath: () => ["hour", "GlueDevEndpoint"] },
    ],
  },
];
