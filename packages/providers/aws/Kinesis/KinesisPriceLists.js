// The prices of AWS that scripts/fetchPrices.js writes in KinesisPrices.json
export default [
  {
    offer: "AmazonKinesis",
    words: /ShardHour|EnhancedFanoutHour|OnDemand-StreamHour/,
    rules: [
      {
        usage: /^Storage-ShardHour$/,
        toPath: () => ["hour", "KinesisShard"],
      },
      {
        usage: /^Extended-ShardHour$/,
        toPath: () => ["hour", "KinesisExtendedRetention"],
      },
      {
        usage: /^EnhancedFanoutHour$/,
        toPath: () => ["hour", "KinesisConsumer"],
      },
      {
        usage: /^OnDemand-StreamHour$/,
        toPath: () => ["hour", "KinesisOnDemandStream"],
      },
    ],
  },
];
