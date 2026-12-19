import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ACM", async function () {
  it("Certificate", () =>
    pipe([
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
      awsResourceTest,
    ])());
});
