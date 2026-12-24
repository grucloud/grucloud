import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DMS", function () {
  it(
    "Certificate",
    pipe(
      () => ({
        groupType: "DMS::Certificate",
        livesNotFound: ({ config }) => [
          {
            CertificateArn: `arn:${config.partition}:dms:${
              config.region
            }:${config.accountId()}:cert:HDKU4NY5ETEZGOZZRMVURZALVJVWBSRJMUQHIIA`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Endpoint",
    pipe(
      () => ({
        groupType: "DMS::Endpoint",
        livesNotFound: ({ config }) => [
          {
            EndpointArn: `arn:${config.partition}:dms:${
              config.region
            }:${config.accountId()}:endpoint:HDKU4NY5ETEZGOZZRMVURZALVJVWBSRJMUQHIIA`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "EventSubscription",
    pipe(
      () => ({
        groupType: "DMS::EventSubscription",
        livesNotFound: ({ config }) => [{ SubscriptionName: "s123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "ReplicationInstance",
    pipe(
      () => ({
        groupType: "DMS::ReplicationInstance",
        livesNotFound: ({ config }) => [
          {
            ReplicationInstanceArn: `arn:${config.partition}:dms:${
              config.region
            }:${config.accountId()}:rep:6UTDJGBOUS3VI3SUWA66XFJCJA`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ReplicationSubnetGroup",
    pipe(
      () => ({
        groupType: "DMS::ReplicationSubnetGroup",
        livesNotFound: ({ config }) => [
          { ReplicationSubnetGroupIdentifier: "s123" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ReplicationTask",
    pipe(
      () => ({
        groupType: "DMS::ReplicationTask",
        livesNotFound: ({ config }) => [
          {
            ReplicationTaskArn: `arn:${config.partition}:dms:${
              config.region
            }:${config.accountId()}:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
