// The prices of AWS that scripts/fetchPrices.js writes in RDSPrices.json
import { get, pipe, split } from "riocuru";
import { toInstanceClass } from "../instanceClass.js";

// The engines, by their operation
const ENGINES = {
  "CreateDBInstance:0002": "mysql",
  "CreateDBInstance:0014": "postgres",
  "CreateDBInstance:0016": "aurora-mysql",
  "CreateDBInstance:0018": "mariadb",
  "CreateDBInstance:0021": "aurora-postgresql",
};

const isEngine = /^CreateDBInstance:00(02|14|16|18|21)$/;

const DEPLOYMENTS = {
  InstanceUsage: "single",
  "Multi-AZUsage": "multi",
  "Multi-AZClusterUsage": "cluster",
};

const STORAGES = {
  "RDS:GP2-Storage": ["single", "gp2"],
  "RDS:GP3-Storage": ["single", "gp3"],
  "RDS:Multi-AZ-GP2-Storage": ["multi", "gp2"],
  "RDS:Multi-AZ-GP3-Storage": ["multi", "gp3"],
  "RDS:Multi-AZCluster-GP3-Storage": ["cluster", "gp3"],
  "RDS:PIOPS-Storage": ["single", "io1"],
  "RDS:Multi-AZ-PIOPS-Storage": ["multi", "io1"],
  "RDS:Multi-AZCluster-PIOPS-Storage": ["cluster", "io1"],
  "RDS:PIOPS-Storage-IO2": ["single", "io2"],
  "RDS:Multi-AZ-PIOPS-Storage-IO2": ["multi", "io2"],
  "RDS:Multi-AZCluster-PIOPS-Storage-IO2": ["cluster", "io2"],
  "RDS:StorageUsage": ["single", "standard"],
  "RDS:Multi-AZ-StorageUsage": ["multi", "standard"],
};

const IOPS = {
  "RDS:PIOPS": ["single", "io1"],
  "RDS:Multi-AZ-PIOPS": ["multi", "io1"],
  "RDS:Multi-AZCluster-PIOPS": ["cluster", "io1"],
  "RDS:IO2-PIOPS": ["single", "io2"],
  "RDS:Multi-AZ-IO2-PIOPS": ["multi", "io2"],
  "RDS:Multi-AZCluster-IO2-PIOPS": ["cluster", "io2"],
};

export default [
  {
    offer: "AmazonRDS",
    words:
      /(InstanceUsage:|Multi-AZ(Cluster)?Usage:|-Storage|PIOPS|StorageUsage|ServerlessV2Usage)[^"]*","CreateDBInstance:00|ProxyUsage","CreateDBProxy:00/,
    rules: [
      // "InstanceUsage:db.t3.micro"
      {
        usage: /^(InstanceUsage|Multi-AZ(Cluster)?Usage):/,
        operation: isEngine,
        toPath: ({ usage, operation }) =>
          pipe(usage, split(":"), ([deployment, instance]) => [
            "hour",
            "Database",
            pipe(ENGINES, get([operation])),
            pipe(DEPLOYMENTS, get([deployment])),
            toInstanceClass(instance),
          ]),
      },
      // The same price for these engines
      {
        usage:
          /^RDS:(Multi-AZ(Cluster)?-)?(GP[23]-Storage|PIOPS-Storage(-IO2)?|StorageUsage)$/,
        operation: isEngine,
        toPath: ({ usage }) => [
          "month",
          "DatabaseStorage",
          ...pipe(STORAGES, get([usage])),
        ],
      },
      {
        usage: /^RDS:(Multi-AZ(Cluster)?-)?(IO2-)?PIOPS$/,
        operation: isEngine,
        toPath: ({ usage }) => [
          "month",
          "DatabaseIops",
          ...pipe(IOPS, get([usage])),
        ],
      },
      // By Aurora capacity unit
      {
        usage: /^Aurora:ServerlessV2Usage$/,
        operation: isEngine,
        toPath: ({ operation }) => [
          "hour",
          "ServerlessCapacity",
          pipe(ENGINES, get([operation])),
        ],
      },
      {
        usage: /^RDS:ProxyUsage$/,
        operation: /^CreateDBProxy:/,
        toPath: () => ["hour", "ProxyVcpu"],
      },
    ],
  },
  // Its clusters and its instances are RDS::DBCluster and RDS::DBInstance.
  {
    offer: "AmazonNeptune",
    words: /InstanceUsage:|Neptune:ServerlessUsage/,
    rules: [
      {
        usage: /^InstanceUsage:/,
        operation: /^CreateDBInstance:0022$/,
        toPath: pipe(get("usage"), split(":"), ([, instance]) => [
          "hour",
          "Database",
          "neptune",
          "single",
          toInstanceClass(instance),
        ]),
      },
      // By Neptune capacity unit
      {
        usage: /^Neptune:ServerlessUsage$/,
        toPath: () => ["hour", "ServerlessCapacity", "neptune"],
      },
    ],
  },
];
