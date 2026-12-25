import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("XRay", function () {
  it(
    "EncryptionConfig",
    pipe(
      () => ({
        groupType: "XRay::EncryptionConfig",
        livesNotFound: ({ config }) => [{}],
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest
    )
  );
  it(
    "Group",
    pipe(
      () => ({
        groupType: "XRay::Group",
        livesNotFound: ({ config }) => [
          {
            GroupARN: `arn:${config.partition}:xray:${
              config.region
            }:${config.accountId()}:group/idonotexist`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ResourcePolicy",
    pipe(
      () => ({
        groupType: "XRay::ResourcePolicy",
        livesNotFound: ({ config }) => [
          { PolicyName: "p123", PolicyRevisionId: "4" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "SamplingRule",
    pipe(
      () => ({
        groupType: "XRay::SamplingRule",
        livesNotFound: ({ config }) => [
          {
            RuleARN: `arn:${config.partition}:xray:${
              config.region
            }:${config.accountId()}:sampling-rule/idonotexist`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
