// The prices of AWS that scripts/fetchPrices.js writes in DocDBElasticPrices.json
export default [
  {
    offer: "AmazonDocDB",
    words: /ElasticCPUUsage/,
    rules: [{ usage: /^ElasticCPUUsage$/, toPath: () => ["hour", "Vcpu"] }],
  },
];
