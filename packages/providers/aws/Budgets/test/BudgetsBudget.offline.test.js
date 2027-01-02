import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, omit, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { BudgetsBudget } from "../BudgetsBudget.js";

const spec = BudgetsBudget({ compare: compareAws({}) });

const EMAIL = { Address: "me@mail.com", SubscriptionType: "EMAIL" };
const SNS = { Address: "arn:aws:sns:topic", SubscriptionType: "SNS" };

const createBudget = ({ subscribers, thresholds }) => ({
  BudgetName: "budget",
  Actions: [{ ActionType: "RUN_SSM_DOCUMENTS", Subscribers: subscribers }],
  Notifications: thresholds.map((Threshold) => ({
    NotificationType: "ACTUAL",
    Threshold,
    Subscribers: subscribers,
  })),
});

const LIVE = createBudget({ subscribers: [EMAIL, SNS], thresholds: [70, 90] });

const hasDiff = (target) =>
  pipe({ ...spec, target, live: LIVE }, spec.compare, get("hasDataDiff"));

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);
const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("Budgets Budget", () => {
  it("ignores the order of the notifications and subscribers", () =>
    pipe(
      { subscribers: [SNS, EMAIL], thresholds: [90, 70] },
      createBudget,
      hasDiff,
      assertEqual(false)
    ));

  it("omits the state of a notification", () =>
    pipe(
      {
        Notifications: [
          { Threshold: 70, NotificationState: "OK", InAlarmCount: 0 },
        ],
      },
      omit(spec.omitProperties),
      assertDeepEqual({ Notifications: [{ Threshold: 70 }] })
    ));

  it("finds a subscriber to add", () =>
    pipe(
      {
        subscribers: [SNS, EMAIL, { ...EMAIL, Address: "you@mail.com" }],
        thresholds: [70, 90],
      },
      createBudget,
      hasDiff,
      assertEqual(true)
    ));
});
