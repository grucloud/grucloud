import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../CloudWatchPriceLists.js";
import createSpecs from "../CloudWatchSpec.js";

const { CompositeAlarm, Dashboard, MetricAlarm } =
  readPrices("CloudWatch").month;
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

const type = "MetricAlarm";

const unit = "Alarms";

const metric = (Period) => ({ MetricStat: { Period } });

const EXPRESSION = { Expression: "m1/m2" };

describe("CloudWatchPrices", () => {
  it("MetricAlarm", () => {
    assertPriced({
      type,
      properties: { Period: 300 },
      expected: [MetricAlarm.Standard],
    });
    assertPriced({
      type,
      properties: { Period: 10 },
      expected: [MetricAlarm.HighResolution],
    });
  });

  it("adds each metric of its expression", () => {
    assertPriced({
      type,
      properties: { Metrics: [EXPRESSION, metric(300), metric(300)] },
      expected: [MetricAlarm.Standard * 2],
    });
    assertPriced({
      type,
      properties: { Metrics: [EXPRESSION, metric(300), metric(30)] },
      expected: [MetricAlarm.HighResolution * 2],
    });
  });

  it("adds the 2 bands of an anomaly detection", () => {
    assertPriced({
      type,
      properties: {
        Metrics: [{ Expression: "ANOMALY_DETECTION_BAND(m1)" }, metric(300)],
        ThresholdMetricId: "ad1",
      },
      expected: [MetricAlarm.Standard * 3],
    });
  });

  it("does not know how many metrics a query reads", () => {
    assertMonthly({
      type,
      properties: { Metrics: [{ Expression: "SELECT AVG(CPU) FROM EC2" }] },
      expected: [NaN],
    });
    assertMonthly({
      type,
      properties: { Metrics: [{ Expression: "select avg(CPU) from EC2" }] },
      expected: [NaN],
    });
  });

  it("CompositeAlarm", () => {
    assertPriced({ type: "CompositeAlarm", expected: [CompositeAlarm] });
  });

  it("Dashboard", () => {
    assertPriced({ type: "Dashboard", expected: [Dashboard] });
  });

  it("does not take the free tier for the price", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "Global-CW:AlarmMonitorUsage", unit, price: 0 },
        { usage: "CW:AlarmMonitorUsage", unit },
        { usage: "CW:HighResAlarmMonitorUsage", unit, price: 2 },
      ],
      expected: [
        { path: ["month", "MetricAlarm", "Standard"], price: 1 },
        { path: ["month", "MetricAlarm", "HighResolution"], price: 2 },
      ],
    });
  });
});
