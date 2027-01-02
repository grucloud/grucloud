import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../QuickSightSpec.js";

const { QuickSightUser } = readPrices("QuickSight").month;
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

const user = (UserRole) => ({ type: "User", properties: { UserRole } });

describe("QuickSightPrices", () => {
  it("User, by its role", () => {
    assertPriced({ ...user("READER"), expected: [QuickSightUser.READER] });
    assertPriced({ ...user("AUTHOR"), expected: [QuickSightUser.AUTHOR] });
    assertPriced({ ...user("ADMIN"), expected: [QuickSightUser.AUTHOR] });
    assertPriced({
      ...user("ADMIN_PRO"),
      expected: [QuickSightUser.AUTHOR_PRO],
    });
    assertPriced({
      type: "User",
      properties: { Role: "ADMIN" },
      expected: [QuickSightUser.AUTHOR],
    });
    assertMonthly({ type: "User", expected: [NaN] });
  });

  it("has free resources", () =>
    pipe(
      [
        "AccountSubscription",
        "Analysis",
        "Dashboard",
        "DataSet",
        "DataSource",
        "Folder",
        "FolderMembership",
        "Group",
        "GroupMembership",
        "IAMPolicyAssignment",
        "Ingestion",
        "RefreshSchedule",
        "Template",
        "TemplateAlias",
        "Theme",
        "VPCConnection",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
