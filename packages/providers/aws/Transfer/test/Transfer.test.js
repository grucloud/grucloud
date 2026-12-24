import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Transfer", function () {
  it(
    "Access",
    pipe(
      () => ({
        groupType: "Transfer::Access",
        livesNotFound: ({ config }) => [
          {
            ServerId: "s-dc21f45ec5764e801",
            ExternalId: "S-1-1-12-1234567890-123456789-1234567890-1234",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Server",
    pipe(
      () => ({
        groupType: "Transfer::Server",
        livesNotFound: ({ config }) => [{ ServerId: "s-dc21f45ec5764e801" }],
      }),
      awsResourceTest
    )
  );
  it(
    "User",
    pipe(
      () => ({
        groupType: "Transfer::User",
        livesNotFound: ({ config }) => [
          { ServerId: "s-dc21f45ec5764e801", UserName: "123" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Workflow",
    pipe(
      () => ({
        groupType: "Transfer::Workflow",
        livesNotFound: ({ config }) => [{ WorkflowId: "w-01234567891234567" }],
      }),
      awsResourceTest
    )
  );
});
