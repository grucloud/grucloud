import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ServiceDiscovery", function () {
  it(
    "HttpNamespace",
    pipe(
      () => ({
        groupType: "ServiceDiscovery::HttpNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Instance",
    pipe(
      () => ({
        groupType: "ServiceDiscovery::Instance",
        livesNotFound: ({ config }) => [
          { InstanceId: "i123", ServiceId: "a1234" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "PrivateDnsNamespace",
    pipe(
      () => ({
        groupType: "ServiceDiscovery::PrivateDnsNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "PublicDnsNamespace",
    pipe(
      () => ({
        groupType: "ServiceDiscovery::PublicDnsNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Service",
    pipe(
      () => ({
        groupType: "ServiceDiscovery::Service",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest
    )
  );
});
