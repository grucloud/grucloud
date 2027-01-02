// The prices of AWS that scripts/fetchPrices.js writes in AppStreamPrices.json
import { get, pipe, replace } from "riocuru";

// "stream.standard.small-fl" => "stream.standard.small". The names of the older graphics ones are cut.
const toInstanceType = pipe(
  get("usage"),
  replace(/-(fl|ib)$/, ""),
  replace(/^graphics-/, "stream.graphics-")
);

export default [
  {
    offer: "AmazonAppStream",
    words: /-(fl|ib)"/,
    rules: [
      // The Windows ones: Linux has "-al", "-rh" or "-rl" before the end, and the multi-session ones another
      // operation. The fleets and the image builders have the same prices.
      {
        usage: /\.[^.]*(small|medium|large)-(fl|ib)$/,
        operation: /^Streaming:001$/,
        toPath: (line) => ["hour", "AppStreamInstance", toInstanceType(line)],
      },
      {
        usage: /^StoppedInstance-fl$/,
        toPath: () => ["hour", "AppStreamStoppedInstance"],
      },
    ],
  },
];
