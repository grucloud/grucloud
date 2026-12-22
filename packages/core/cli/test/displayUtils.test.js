import { describe, it } from "node:test";
import { displayPlan } from "../displayUtils.js";
describe("displayUtils", function () {
  it("displayPlan error", function () {
    const plan = {
      providerName: "mock",
      newOrUpdate: [{ error: { message: "error" } }],
      destroy: [],
    };
    displayPlan(plan);
  });
  it("displayPlan ok", function () {
    const plan = {
      providerName: "mock",
      newOrUpdate: [
        {
          action: "CREATE",
          resource: { name: "volume", type: "Volume" },
          targert: {},
        },
      ],
      destroy: [],
    };
    displayPlan(plan);
  });
});
