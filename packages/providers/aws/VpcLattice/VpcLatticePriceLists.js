// The prices of AWS that scripts/fetchPrices.js writes in VpcLatticePrices.json
export default [
  {
    offer: "AmazonVPC",
    words: /VPCLattice-Service-Hourly/,
    rules: [
      {
        usage: /^VPCLattice-Service-Hourly$/,
        toPath: () => ["hour", "VpcLatticeService"],
      },
    ],
  },
];
