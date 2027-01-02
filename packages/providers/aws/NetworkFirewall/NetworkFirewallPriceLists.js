// The prices of AWS that scripts/fetchPrices.js writes in NetworkFirewallPrices.json
export default [
  {
    offer: "AWSNetworkFirewall",
    words: /Endpoint-Hour/,
    rules: [
      // Without the secondary endpoints, nor the ones of the internet gateway and of the proxy
      {
        usage: /^Endpoint-Hour$/,
        toPath: () => ["hour", "Firewall", "endpoint"],
      },
      {
        usage: /^Advanced-Inspection-Endpoint-Hour$/,
        toPath: () => ["hour", "Firewall", "advancedInspection"],
      },
    ],
  },
];
