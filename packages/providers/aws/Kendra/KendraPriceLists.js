// The prices of AWS that scripts/fetchPrices.js writes in KendraPrices.json
export default [
  {
    offer: "AmazonKendra",
    words: /Kendra/,
    rules: [
      // The price lists also have KendraEnterpriseEdition, KendraQueryCapacityUnit and KendraStorageCapacityUnit:
      // the former prices, 5 times higher.
      {
        usage: /^KendraDeveloperEdition$/,
        toPath: () => ["hour", "DEVELOPER_EDITION", "Index"],
      },
      {
        usage: /^Kendra-Enterprise-Edition$/,
        toPath: () => ["hour", "ENTERPRISE_EDITION", "Index"],
      },
      {
        usage: /^Kendra-Query-Capacity-Unit$/,
        toPath: () => ["hour", "ENTERPRISE_EDITION", "Query"],
      },
      {
        usage: /^Kendra-Storage-Capacity-Unit$/,
        toPath: () => ["hour", "ENTERPRISE_EDITION", "Storage"],
      },
      {
        usage: /^Kendra-GenAI-Ent-Base-Capacity$/,
        toPath: () => ["hour", "GEN_AI_ENTERPRISE_EDITION", "Index"],
      },
      {
        usage: /^Kendra-GenAI-Ent-Addl-QueryCap$/,
        toPath: () => ["hour", "GEN_AI_ENTERPRISE_EDITION", "Query"],
      },
      {
        usage: /^Kendra-GenAI-Ent-Addl-StorageCap$/,
        toPath: () => ["hour", "GEN_AI_ENTERPRISE_EDITION", "Storage"],
      },
      {
        usage: /^Kendra-Connector-MonthlyFee$/,
        toPath: () => ["month", "Connector"],
      },
    ],
  },
];
