import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ACM", function () {
  it(
    "Certificate",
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
    )
  );
});
