// The prices of AWS that scripts/fetchPrices.js writes in MWAAPrices.json
import { get, match, pipe } from "riocuru";

// "Airflow-2XLargeWorker"
const USAGE =
  /^Airflow-(Micro|Small|Medium|Large|XLarge|2XLarge)(Environment|Worker|Scheduler|WebServer)$/;

export default [
  {
    offer: "AmazonMWAA",
    words: /Airflow-/,
    rules: [
      {
        usage: USAGE,
        toPath: pipe(get("usage"), match(USAGE), ([, size, item]) => [
          "hour",
          item,
          `mw1.${size.toLowerCase()}`,
        ]),
      },
    ],
  },
];
