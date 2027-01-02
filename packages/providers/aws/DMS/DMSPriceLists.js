// The prices of AWS that scripts/fetchPrices.js writes in DMSPrices.json
import { get, pipe, split } from "riocuru";

const DEPLOYMENTS = { InstanceUsg: "single", "Multi-AZUsg": "multi" };

const STORAGES = {
  "DMS:GP2-Storage": "single",
  "DMS:Multi-AZ-GP2-Storage": "multi",
};

export default [
  {
    offer: "AWSDatabaseMigrationSvc",
    words: /InstanceUsg:|Multi-AZUsg:|GP2-Storage/,
    rules: [
      // "InstanceUsg:dms.t3.micro". "Global-InstanceUsg:dms.t3.micro" is the free tier.
      {
        usage: /^(InstanceUsg|Multi-AZUsg):/,
        operation: /^CreateDMSInstance$/,
        toPath: pipe(get("usage"), split(":"), ([deployment, instance]) => [
          "hour",
          "Instance",
          pipe(DEPLOYMENTS, get([deployment])),
          instance,
        ]),
      },
      {
        usage: /^DMS:(Multi-AZ-)?GP2-Storage$/,
        operation: /^CreateDMSInstance$/,
        toPath: ({ usage }) => [
          "month",
          "Storage",
          pipe(STORAGES, get([usage])),
        ],
      },
    ],
  },
];
