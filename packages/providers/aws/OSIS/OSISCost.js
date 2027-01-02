// What the minimum capacity of the pipelines costs
// https://aws.amazon.com/opensearch-service/pricing

// cost: cost.costOf(pipelineItems)
export const pipelineItems = ({ MinUnits = NaN }) => [
  { name: "minimum OCUs", hour: ["IngestionUnit"], quantity: MinUnits },
];
