// The prices of AWS that scripts/fetchPrices.js writes in NetworkManagerPrices.json
export default [
  {
    offer: "AWSCloudWAN",
    words: /CloudWAN-/,
    rules: [
      {
        usage: /^CloudWAN-CoreNetworkEdge-Hours$/,
        toPath: () => ["hour", "CloudWanEdge"],
      },
      {
        usage: /^CloudWAN-Attachment-Hours$/,
        operation: /^CloudWANVPC$/,
        toPath: () => ["hour", "CloudWanAttachment"],
      },
    ],
  },
];
