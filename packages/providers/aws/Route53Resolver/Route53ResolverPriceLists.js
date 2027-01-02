// The prices of AWS that scripts/fetchPrices.js writes in Route53ResolverPrices.json
export default [
  {
    offer: "AmazonRoute53",
    words: /ResolverNetworkInterface|FirewallDomainName/,
    rules: [
      {
        usage: /^ResolverNetworkInterface$/,
        toPath: () => ["hour", "ResolverAddress"],
      },
      {
        usage: /^DNS-FirewallDomainName$/,
        toPath: () => ["month", "FirewallDomain"],
      },
    ],
  },
];
