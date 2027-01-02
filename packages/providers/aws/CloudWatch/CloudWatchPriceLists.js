// The prices of AWS that scripts/fetchPrices.js writes in CloudWatchPrices.json
const offer = "AmazonCloudWatch";

export default [
  {
    offer,
    words: /AlarmMonitorUsage/,
    rules: [
      {
        usage: /^CW:AlarmMonitorUsage$/,
        toPath: () => ["month", "MetricAlarm", "Standard"],
      },
      {
        usage: /^CW:HighResAlarmMonitorUsage$/,
        toPath: () => ["month", "MetricAlarm", "HighResolution"],
      },
      {
        usage: /^CW:CompositeAlarmMonitorUsage$/,
        toPath: () => ["month", "CompositeAlarm"],
      },
    ],
  },
  {
    offer,
    // The same price everywhere
    region: "aws-other",
    words: /DashboardsUsageHour/,
    rules: [
      {
        usage: /^DashboardsUsageHour$/,
        toPath: () => ["month", "Dashboard"],
      },
    ],
  },
];
