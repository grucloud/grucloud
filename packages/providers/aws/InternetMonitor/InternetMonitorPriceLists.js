// The prices of AWS that scripts/fetchPrices.js writes in InternetMonitorPrices.json
export default [
  {
    offer: "AmazonCloudWatch",
    words: /InternetMonitor-MonitoredResource/,
    rules: [
      {
        usage: /^CW:InternetMonitor-MonitoredResource$/,
        toPath: () => ["hour", "InternetMonitorResource"],
      },
    ],
  },
];
