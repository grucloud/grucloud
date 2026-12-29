import assert from "node:assert/strict";
import { stripVTControlCharacters } from "node:util";
import { after, before, beforeEach, describe, it } from "node:test";
import { callProp, first, flatMap, get, map, pipe, size } from "riocuru";
import {
  displayListSummary,
  displayLive,
  displayPlan,
  displayPlanDestroySummary,
  displayPlanSummary,
} from "../../displayUtils.js";

const vpc = {
  name: "vpc",
  displayName: "vpc",
  type: "Vpc",
  group: "EC2",
  groupType: "EC2::Vpc",
};

const create = { action: "CREATE", resource: vpc, target: { Size: 1 } };
const destroy = { action: "DESTROY", resource: vpc, live: { Size: 1 } };

const update = {
  action: "UPDATE",
  id: "vpc-1",
  resource: vpc,
  diff: {
    liveDiff: {},
    updateNeedRestart: true,
    hasDataDiff: true,
    jsonDiff: [
      { value: "{\n" },
      { value: "  1\n", removed: true },
      { value: "  2\n", added: true },
      { value: "}" },
    ],
    hasTagsDiff: true,
    tags: { diffTags: [{ value: "tag", added: true }] },
  },
};

const { columns } = process.stdout;

// The printed lines, without their colors
const printed = () =>
  pipe(
    console,
    get("log.mock.calls"),
    flatMap(pipe(get("arguments"), first, callProp("split", "\n"))),
    map(pipe(stripVTControlCharacters, callProp("trimEnd")))
  );

// The printed lines without the outer table
const printedItem = pipe(printed, callProp("slice", 3, -3));

describe("displayUtils", () => {
  before(() => {
    process.stdout.columns = 40;
  });

  after(() => {
    process.stdout.columns = columns;
  });

  beforeEach((context) => context.mock.method(console, "log", () => undefined));

  it("displayListSummary", () => {
    displayListSummary([
      {
        providerName: "aws",
        error: "failed",
        results: [
          { groupType: "EC2::Vpc", resources: [vpc, { displayName: "b" }] },
          { groupType: "Empty", resources: [] },
          {
            groupType: "Hidden",
            resources: [{ displayName: "c", hideResource: () => true }],
          },
          { groupType: "Error", error: "error" },
        ],
      },
    ]);
    assert.deepEqual(printed(), [
      "List Summary:",
      "Provider: aws",
      "┌───────────────────────────────────┐",
      "│ aws                               │",
      "├───────────────────────────────────┤",
      "│ failed                            │",
      "├──────────┬────────────────────────┤",
      "│ EC2::Vpc │ vpc                    │",
      "│          │ b                      │",
      "└──────────┴────────────────────────┘",
    ]);
  });

  it("displayPlanSummary", () => {
    displayPlanSummary([
      { error: "error" },
      {
        providerName: "aws",
        resultCreate: [create, create],
        resultDestroy: [destroy],
      },
    ]);
    assert.deepEqual(printed(), [
      "┌───────────────────────────────────┐",
      "│ Plan summary for provider aws     │",
      "├───────────────────────────────────┤",
      "│ DEPLOY RESOURCES                  │",
      "├──────────┬────────────────────────┤",
      "│ EC2::Vpc │ vpc, vpc               │",
      "├──────────┴────────────────────────┤",
      "│ DESTROY RESOURCES                 │",
      "├──────────┬────────────────────────┤",
      "│ EC2::Vpc │ vpc                    │",
      "└──────────┴────────────────────────┘",
    ]);
  });

  it("displayPlanDestroySummary", () => {
    displayPlanDestroySummary([
      { providerName: "aws", error: "failed", plans: [destroy] },
      { providerName: "mock", plans: [] },
    ]);
    assert.deepEqual(printed(), [
      "┌───────────────────────────────────┐",
      "│ failed                            │",
      "├───────────────────────────────────┤",
      "│ Destroy summary for provider aws  │",
      "├──────────┬────────────────────────┤",
      "│ EC2::Vpc │ vpc                    │",
      "└──────────┴────────────────────────┘",
      "",
    ]);
  });

  it("displayPlan create, destroy, wait and error", () => {
    displayPlan({
      providerName: "aws",
      newOrUpdate: [
        { action: "WAIT_CREATION", resource: vpc },
        { ...create, error: { message: "failed" } },
        create,
      ],
      destroy: [destroy],
    });
    assert.deepEqual(printed(), [
      "┌──────────────────────────────────────┐",
      "│ 4 EC2::Vpc from aws                  │",
      "├──────────────────────────────────────┤",
      "│ ┌─────────────────────────────────┐  │",
      "│ │ DESTROY: vpc                    │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │ Size: 1                         │  │",
      "│ │                                 │  │",
      "│ └─────────────────────────────────┘  │",
      "├──────────────────────────────────────┤",
      "│ ┌─────────────────────────────────┐  │",
      "│ │ CREATE: vpc                     │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │ Size: 1                         │  │",
      "│ │                                 │  │",
      "│ └─────────────────────────────────┘  │",
      "├──────────────────────────────────────┤",
      "│ message: failed                      │",
      "│                                      │",
      "├──────────────────────────────────────┤",
      "│ ┌─────────────────────────────────┐  │",
      "│ │ WAIT_CREATION: vpc              │  │",
      "│ └─────────────────────────────────┘  │",
      "└──────────────────────────────────────┘",
      "",
      "",
    ]);
  });

  it("displayPlan update", () => {
    displayPlan({ providerName: "aws", newOrUpdate: [update], destroy: [] });
    assert.deepEqual(printedItem(), [
      "│ ┌─────────────────────────────────┐  │",
      "│ │ UPDATE: name: vpc, id: vpc-1    │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │ REQUIRES STOPPING AND STARTING  │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │   {                             │  │",
      "│ │   -   1                         │  │",
      "│ │ - +   2                         │  │",
      "│ │ +   }                           │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │ UPDATE TAGS                     │  │",
      "│ ├─────────────────────────────────┤  │",
      "│ │ + tag                           │  │",
      "│ └─────────────────────────────────┘  │",
    ]);
  });

  it("displayPlan without a plan", () => {
    displayPlan({ providerName: "aws", newOrUpdate: [], destroy: [] });
    assert.deepEqual(printed(), []);
  });

  it("displayPlan with an unknown action", () =>
    assert.rejects(
      () =>
        displayPlan({
          providerName: "aws",
          newOrUpdate: [{ action: "UNKNOWN", resource: vpc }],
          destroy: [],
        }),
      /not a valid action in resource/
    ));

  it("displayLive", () => {
    displayLive({
      providerName: "aws",
      resources: [
        {
          groupType: "EC2::Vpc",
          resources: [
            { ...vpc, managedByUs: true, live: { Size: 1 } },
            { ...vpc, hideResource: () => true },
          ],
        },
        { groupType: "EC2::Subnet", error: "failed" },
        { groupType: "Empty" },
      ],
    });
    assert.deepEqual(printed(), [
      "┌────────────────────────────────────┐",
      "│ 2 EC2::Vpc from aws                │",
      "├────────────────────────────────────┤",
      "│ name: vpc                          │",
      "│ managedByUs: Yes                   │",
      "│ live:                              │",
      "│   Size: 1                          │",
      "│                                    │",
      "└────────────────────────────────────┘",
      "",
      "",
      "┌────────────────────────────────────┐",
      "│ 0 EC2::Subnet from aws             │",
      "├────────────────────────────────────┤",
      "│ 'failed'                           │",
      "└────────────────────────────────────┘",
      "",
      "",
    ]);
  });

  it("a terminal with 0 columns has the default width", () => {
    process.stdout.columns = 0;
    displayPlanSummary([
      { providerName: "aws", resultCreate: [create], resultDestroy: [] },
    ]);
    process.stdout.columns = 40;
    assert.deepEqual(pipe(printed, map(size))(), Array(7).fill(137));
  });
});
