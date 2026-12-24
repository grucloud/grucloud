import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Amplify", function () {
  it(
    "App",
    pipe(
      () => ({
        groupType: "Amplify::App",
        livesNotFound: ({ config }) => [{ appId: "d123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "BackendEnvironment",
    pipe(
      () => ({
        groupType: "Amplify::BackendEnvironment",
        livesNotFound: ({ config }) => [
          { appId: "d123", environmentName: "e123" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Branch",
    pipe(
      () => ({
        groupType: "Amplify::Branch",
        livesNotFound: ({ config }) => [{ appId: "d123", branchName: "e123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "DomainAssociation",
    pipe(
      () => ({
        groupType: "Amplify::DomainAssociation",
        livesNotFound: ({ config }) => [
          { appId: "d123", domainName: "pets.com" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Webhook",
    pipe(
      () => ({
        groupType: "Amplify::Webhook",
        livesNotFound: ({ config }) => [{ webhookId: "11111111111111111111" }],
      }),
      awsResourceTest
    )
  );
});
