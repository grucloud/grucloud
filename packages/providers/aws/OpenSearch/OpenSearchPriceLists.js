// The prices of AWS that scripts/fetchPrices.js writes in OpenSearchPrices.json
import { append, get, last, pipe, split } from "riocuru";

// The usage of the price list => VolumeType
const VOLUMES = {
  "ES:GP2-Storage": "gp2",
  "ES:GP3-Storage": "gp3",
  "ES:PIOPS-Storage": "io1",
  "ES:Magnetic-Storage": "standard",
};

// "ESInstance:t3.small" => "t3.small.search"
const toInstanceType = pipe(get("usage"), split(":"), last, append(".search"));

export default [
  {
    offer: "AmazonES",
    words: /ESInstance:|ES:/,
    rules: [
      {
        usage: /^ESInstance:/,
        toPath: (line) => ["hour", "SearchInstance", toInstanceType(line)],
      },
      {
        usage: /^ES:(GP2|GP3|PIOPS|Magnetic)-Storage$/,
        toPath: ({ usage }) => [
          "month",
          "SearchVolume",
          pipe(VOLUMES, get([usage])),
        ],
      },
      {
        usage: /^ES:PIOPS$/,
        toPath: () => ["month", "SearchIops", "io1"],
      },
    ],
  },
];
