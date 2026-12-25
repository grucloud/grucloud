import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RolesAnywhere", function () {
  it(
    "CRL",
    pipe(
      () => ({
        groupType: "RolesAnywhere::CRL",
        livesNotFound: ({ config }) => [
          {
            crlId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Profile",
    pipe(
      () => ({
        groupType: "RolesAnywhere::Profile",
        livesNotFound: ({ config }) => [
          {
            profileId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "TrustAnchor",
    pipe(
      () => ({
        groupType: "RolesAnywhere::TrustAnchor",
        livesNotFound: ({ config }) => [
          {
            trustAnchorId: "8e404ea1-csye-ptqx-tiqy-r1ujif70lq3p",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
