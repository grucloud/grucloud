import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ACM", async function () {
  it("Certificate", () =>
    pipe(
      () => ({
        groupType: "ACM::Certificate",
        livesNotFound: ({ config }) => [
          {
            CertificateArn: `arn:${
              config.partition
            }:acm:us-east-1:${config.accountId()}:certificate/1ef2da5d-bcf6-4dcd-94c1-1532a8d64eff`,
          },
        ],
      }),
      awsResourceTest
    )());
});
