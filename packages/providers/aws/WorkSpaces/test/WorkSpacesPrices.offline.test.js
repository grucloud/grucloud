import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../WorkSpacesPriceLists.js";
import createSpecs from "../WorkSpacesSpec.js";

const { month } = readPrices("WorkSpaces");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const WINDOWS = month.Workspace.Windows;

const workspace = (WorkspaceProperties) => ({
  type: "Workspace",
  properties: {
    WorkspaceProperties: {
      ComputeTypeName: "STANDARD",
      RunningMode: "ALWAYS_ON",
      ...WorkspaceProperties,
    },
  },
});

// The columns of a Standard one
const BUNDLE = {
  unit: "Month",
  bundle: "Standard (2 vCPU, 4GB RAM)",
  root: "80 GB",
  user: "50 GB",
};

describe("WorkSpacesPrices", () => {
  it("a workspace with the volumes of its bundle", () => {
    assertPriced({
      ...workspace({}),
      expected: [WINDOWS.ALWAYS_ON.STANDARD["80-50"]],
    });
    assertPriced({
      ...workspace({ UserVolumeSizeGib: 10 }),
      expected: [WINDOWS.ALWAYS_ON.STANDARD["80-10"]],
    });
  });

  it("the monthly fee of an AutoStop one, without its hours", () => {
    assertPriced({
      ...workspace({ RunningMode: "AUTO_STOP" }),
      expected: [WINDOWS.AUTO_STOP.STANDARD["80-50"]],
    });
  });

  it("by its system", () =>
    pipe(
      [
        ["WINDOWS_SERVER_2022", "Windows"],
        ["WINDOWS_11", "WindowsBYOL"],
        ["AMAZON_LINUX_2", "AmazonLinux"],
        ["UBUNTU_24_04", "Ubuntu"],
        ["RHEL_9", "RedHat"],
        ["ROCKY_9", "Rocky"],
      ],
      forEach(([OperatingSystemName, system]) =>
        assertPriced({
          ...workspace({ OperatingSystemName }),
          expected: [month.Workspace[system].ALWAYS_ON.STANDARD["80-50"]],
        })
      )
    ));

  // The example of the FAQ: 350 GB and 100 GB, with 175 GB more than in the bundle
  it("the additional GB of the bigger volumes", () => {
    assertPriced({
      ...workspace({ ComputeTypeName: "POWER", RootVolumeSizeGib: 350 }),
      expected: [WINDOWS.ALWAYS_ON.POWER["175-100"], month.Volume * 175],
    });
  });

  it("does not know the volumes that AWS does not accept", () =>
    pipe(
      [
        { RootVolumeSizeGib: 80, UserVolumeSizeGib: 150 },
        { RootVolumeSizeGib: 200, UserVolumeSizeGib: 10 },
        { RootVolumeSizeGib: 100, UserVolumeSizeGib: 100 },
      ],
      forEach((volumes) =>
        assertMonthly({ ...workspace(volumes), expected: [NaN] })
      )
    ));

  it("a graphics one has its own volumes", () => {
    assertPriced({
      ...workspace({
        ComputeTypeName: "GRAPHICS_G6_4XLARGE",
        RootVolumeSizeGib: 200,
        UserVolumeSizeGib: 150,
      }),
      expected: [WINDOWS.ALWAYS_ON.GRAPHICS_G6_4XLARGE["200-150"]],
    });
  });

  it("is billed for a month at least", () => {
    assertMinimum({
      ...workspace({}),
      expected: [WINDOWS.ALWAYS_ON.STANDARD["80-50"]],
    });
  });

  it("does not know what only the bundle tells", () => {
    assertMonthly({
      type: "Workspace",
      properties: { BundleId: "wsb-bh8rsxt14" },
      expected: [NaN],
    });
    assertMonthly({
      ...workspace({ ComputeTypeName: "GRAPHICS_G6_4XLARGE" }),
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      ["Directory", "IpGroup"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("takes the prices of the personal workspaces", () => {
    assertPrices({
      priceLists,
      lines: [
        { ...BUNDLE, usage: "USE1-AW-HW-1" },
        { ...BUNDLE, usage: "USE1-AW-HWB2-AutoStop-User" },
        { ...BUNDLE, usage: "USE1-AW-HW-1-AutoStop-User-Standby" },
        { ...BUNDLE, usage: "USE1-AW-HW-1-AutoStop-Usage", unit: "Hour" },
        { ...BUNDLE, usage: "USE1-AW-HW-1-Pools-Usage", unit: "hour" },
        { ...BUNDLE, usage: "USE1-AW-HWBNEW-1", price: 9 },
        {
          ...BUNDLE,
          usage: "USE1-AW-HW-GP-4xlarge",
          bundle: "General Purpose (16 vCPU, 64GB RAM)",
          root: "175 GB",
          user: "100 GB",
        },
        { ...BUNDLE, usage: "USE1-AW-HW-Root-Usage", unit: "GB-Month" },
      ],
      expected: [
        {
          path: [
            "month",
            "Workspace",
            "Windows",
            "ALWAYS_ON",
            "STANDARD",
            "80-50",
          ],
          price: 1,
        },
        {
          path: [
            "month",
            "Workspace",
            "WindowsBYOL",
            "AUTO_STOP",
            "STANDARD",
            "80-50",
          ],
          price: 1,
        },
        {
          path: [
            "month",
            "Workspace",
            "Windows",
            "ALWAYS_ON",
            "GENERALPURPOSE_4XLARGE",
            "175-100",
          ],
          price: 1,
        },
        { path: ["month", "Volume"], price: 1 },
      ],
    });
  });
});
