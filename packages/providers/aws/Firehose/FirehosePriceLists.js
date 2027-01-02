// The prices of AWS that scripts/fetchPrices.js writes in FirehosePrices.json
export default [
  {
    offer: "AmazonKinesisFirehose",
    words: /VpcDelivery-Hours/,
    rules: [
      {
        usage: /^Firehose-VpcDelivery-Hours$/,
        toPath: () => ["hour", "FirehoseVpcDelivery"],
      },
    ],
  },
];
