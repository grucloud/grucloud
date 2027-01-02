// The prices of AWS that scripts/fetchPrices.js writes in GlobalAcceleratorPrices.json
export default [
  {
    offer: "AWSGlobalAccelerator",
    region: "aws-other",
    words: /Global-Accelerator-fixed-fee/,
    rules: [
      {
        usage: /^Global-Accelerator-fixed-fee$/,
        toPath: () => ["hour", "Accelerator"],
      },
    ],
  },
];
