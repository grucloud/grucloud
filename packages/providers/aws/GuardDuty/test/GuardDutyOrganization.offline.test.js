import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { GuardDutyOrganizationConfiguration } from "../GuardDutyOrganizationConfiguration.js";

const { create, update } = GuardDutyOrganizationConfiguration({});

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// AWS returns both, and only accepts one of them
describe("GuardDuty::OrganizationConfiguration", () => {
  it("only sends AutoEnableOrganizationMembers", () =>
    pipe(
      { AutoEnable: false, AutoEnableOrganizationMembers: "NONE" },
      create.filterPayload,
      assertEqual({ AutoEnableOrganizationMembers: "NONE" })
    ));

  it("keeps ALL", () =>
    pipe(
      { AutoEnable: true, AutoEnableOrganizationMembers: "ALL" },
      create.filterPayload,
      assertEqual({ AutoEnableOrganizationMembers: "ALL" })
    ));

  // NONE is the default value of gc
  it("enables the new members with AutoEnable only", () =>
    pipe(
      { AutoEnable: true, AutoEnableOrganizationMembers: "NONE" },
      create.filterPayload,
      assertEqual({ AutoEnableOrganizationMembers: "NEW" })
    ));

  it("sends the same for an update", () =>
    pipe(
      {
        payload: { AutoEnable: false, AutoEnableOrganizationMembers: "NEW" },
        live: { DetectorId: "d" },
      },
      update.filterParams,
      assertEqual({ DetectorId: "d", AutoEnableOrganizationMembers: "NEW" })
    ));
});
