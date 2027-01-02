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

const DEPLOYMENTS = { InstanceUsage: "single", "Multi-AZUsage": "multi" };

const STORAGES = {
  "RDS:GP2-Storage": ["single", "gp2"],
  "RDS:GP3-Storage": ["single", "gp3"],
  "RDS:Multi-AZ-GP2-Storage": ["multi", "gp2"],
  "RDS:Multi-AZ-GP3-Storage": ["multi", "gp3"],
};

export default [
  {
    offer: "AmazonRDS",
    words:
      /(InstanceUsage:|Multi-AZUsage:|GP[23]-Storage)[^"]*","CreateDBInstance:00/,
    rules: [
      // "InstanceUsage:db.t3.micro"
      {
        usage: /^(InstanceUsage|Multi-AZUsage):/,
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
        usage: /^RDS:(Multi-AZ-)?GP[23]-Storage$/,
        operation: isEngine,
        toPath: ({ usage }) => [
          "month",
          "DatabaseStorage",
          ...pipe(STORAGES, get([usage])),
        ],
      },
    ],
  },
];
