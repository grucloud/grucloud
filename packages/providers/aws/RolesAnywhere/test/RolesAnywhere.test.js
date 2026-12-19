import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RolesAnywhere", async function () {
  it("CRL", () =>
    pipe([
      () => ({
        groupType: "RolesAnywhere::CRL",
        livesNotFound: ({ config }) => [
          {
            crlId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Profile", () =>
    pipe([
      () => ({
        groupType: "RolesAnywhere::Profile",
        livesNotFound: ({ config }) => [
          {
            profileId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("TrustAnchor", () =>
    pipe([
      () => ({
        groupType: "RolesAnywhere::TrustAnchor",
        livesNotFound: ({ config }) => [
          {
            trustAnchorId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
