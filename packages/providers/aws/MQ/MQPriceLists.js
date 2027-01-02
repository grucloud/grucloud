// The prices of AWS that scripts/fetchPrices.js writes in MQPrices.json
import { get, pipe, split } from "riocuru";
import { toInstanceClass } from "../instanceClass.js";

const DEPLOYMENTS = {
  "Single-AZUsage": ["activemq", "SINGLE_INSTANCE"],
  "Multi-AZUsage": ["activemq", "ACTIVE_STANDBY_MULTI_AZ"],
  "RabbitMQ-Single-InstanceUsage": ["rabbitmq", "SINGLE_INSTANCE"],
  "RabbitMQ-3-InstanceUsage": ["rabbitmq", "CLUSTER_MULTI_AZ"],
};

const STORAGES = {
  "TimedStorage-EBS-ByteHrs": "activemq",
  "TimedStorage-RabbitMQ-ByteHrs": "rabbitmq",
};

export default [
  {
    offer: "AmazonMQ",
    words: /AZUsage:|InstanceUsage:|TimedStorage/,
    rules: [
      // "RabbitMQ-Single-InstanceUsage:mq.m5.2xl", for all the instances of the broker
      {
        usage:
          /^(Single-AZUsage|Multi-AZUsage|RabbitMQ-(Single|3)-InstanceUsage):/,
        operation: /^CreateBroker:/,
        toPath: pipe(get("usage"), split(":"), ([deployment, instance]) => [
          "hour",
          "Broker",
          ...pipe(DEPLOYMENTS, get([deployment])),
          toInstanceClass(instance),
        ]),
      },
      // For each broker of a replicated pair, the same for all the instances
      {
        usage: /^Multi-AZUsage:/,
        operation: /^ActiveMQ-CRDR$/,
        toPath: () => ["hour", "Replication"],
      },
      {
        usage: /^TimedStorage-(EBS|RabbitMQ)-ByteHrs$/,
        toPath: ({ usage }) => [
          "month",
          "Storage",
          pipe(STORAGES, get([usage])),
        ],
      },
    ],
  },
];
