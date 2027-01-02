// The prices of AWS that scripts/fetchPrices.js writes in DynamoDBPrices.json
import { eq, get, includes, pipe, startsWith, switchCase } from "riocuru";

const toTableClass = switchCase(
  pipe(get("usage"), startsWith("IA-")),
  "STANDARD_INFREQUENT_ACCESS",
  "STANDARD"
);

const toName = switchCase(
  pipe(get("usage"), includes("Read")),
  "TableReadUnit",
  "TableWriteUnit"
);

const isFreeTier = pipe(get("price"), Number, eq(0));

export default [
  {
    offer: "AmazonDynamoDB",
    words: /(Read|Write)CapacityUnit-Hrs/,
    rules: [
      {
        usage: /^(IA-)?(Read|Write)CapacityUnit-Hrs$/,
        toPath: switchCase(isFreeTier, undefined, (line) => [
          "hour",
          toName(line),
          toTableClass(line),
        ]),
      },
    ],
  },
];
