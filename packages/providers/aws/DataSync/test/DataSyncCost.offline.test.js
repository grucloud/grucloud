import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions } from "../../test/costAssertions.js";
import createSpecs from "../DataSyncSpec.js";

const { assertMonthly, assertPriced } = costAssertions(createSpecs);

describe("DataSyncCost", () => {
  it("has free locations", () =>
    pipe(
      [
        "LocationEfs",
        "LocationFsxLustre",
        "LocationFsxOpenZfs",
        "LocationFsxWindows",
        "LocationS3",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("a task costs when it runs, so a scheduled one is not known", () => {
    assertPriced({
      type: "Task",
      properties: { Name: "my-task" },
      expected: [],
    });
    assertPriced({
      type: "Task",
      properties: {
        Schedule: { ScheduleExpression: "rate(1 day)", Status: "DISABLED" },
      },
      expected: [],
    });
    assertMonthly({
      type: "Task",
      properties: { Schedule: { ScheduleExpression: "rate(1 day)" } },
      expected: [NaN],
    });
  });
});
