// The prices of AWS that scripts/fetchPrices.js writes in CodePipelinePrices.json
export default [
  {
    offer: "AWSCodePipeline",
    words: /activePipeline/,
    rules: [
      { usage: /^activePipeline$/, toPath: () => ["month", "ActivePipeline"] },
    ],
  },
];
