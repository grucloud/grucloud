// The prices of AWS that scripts/fetchPrices.js writes in MSKPrices.json
import { get, pipe, replace } from "riocuru";

export default [
  {
    offer: "AmazonMSK",
    words: /Kafka|Express/,
    rules: [
      // "Kafka.m5.large" and "Express.m7g.large" => "kafka.m5.large" and "express.m7g.large"
      {
        usage: /^(Kafka|Express)\.\w+\.\w+$/,
        operation: /^RunBroker$/,
        toPath: pipe(
          get("usage"),
          replace("Kafka", "kafka"),
          replace("Express", "express"),
          (instanceType) => ["hour", "Broker", instanceType]
        ),
      },
      {
        usage: /^KafkaServerless-ClusterHours$/,
        toPath: () => ["hour", "Serverless"],
      },
      {
        usage: /^Kafka\.Storage\.GP2$/,
        toPath: () => ["month", "Storage"],
      },
      {
        usage: /^Kafka\.Throughput$/,
        toPath: () => ["month", "Throughput"],
      },
    ],
  },
];
