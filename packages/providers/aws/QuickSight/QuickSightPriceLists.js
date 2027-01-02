// The prices of AWS that scripts/fetchPrices.js writes in QuickSightPrices.json
const offer = "AmazonQuickSight";

// The ones of the Enterprise edition
export default [
  {
    offer,
    words: /-Enterprise-Month"/,
    rules: [
      {
        usage: /^Reader-Enterprise-Month$/,
        toPath: () => ["month", "QuickSightUser", "READER"],
      },
      {
        usage: /^Reader-Pro-Enterprise-Month$/,
        toPath: () => ["month", "QuickSightUser", "READER_PRO"],
      },
      {
        usage: /^Author-Pro-Enterprise-Month$/,
        toPath: () => ["month", "QuickSightUser", "AUTHOR_PRO"],
      },
    ],
  },
  {
    offer,
    // The same price everywhere
    region: "aws-other",
    words: /QS-User-Enterprise-Month"/,
    rules: [
      {
        usage: /^QS-User-Enterprise-Month$/,
        toPath: () => ["month", "QuickSightUser", "AUTHOR"],
      },
    ],
  },
];
