// The prices of AWS that scripts/fetchPrices.js writes in RedshiftPrices.json
import { get, pipe, split } from "riocuru";

export default [
  {
    offer: "AmazonRedshift",
    words: /Node:/,
    rules: [
      // "Node:ra3.xlplus"
      {
        usage: /^Node:/,
        operation: /^RunComputeNode:0001$/,
        toPath: pipe(get("usage"), split(":"), ([, nodeType]) => [
          "hour",
          "Node",
          nodeType,
        ]),
      },
    ],
  },
];
