// The prices of AWS that scripts/fetchPrices.js writes in MediaConvertPrices.json
export default [
  {
    offer: "AWSElementalMediaConvert",
    words: /-RTS-Y/,
    rules: [
      {
        usage: /^[A-Z]+-RTS-Y$/,
        toPath: () => ["month", "MediaConvertReservedSlot"],
      },
    ],
  },
];
