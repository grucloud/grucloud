import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ServiceDiscovery", async function () {
  it("HttpNamespace", () =>
    pipe([
      () => ({
        groupType: "ServiceDiscovery::HttpNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest,
    ])());
  it("Instance", () =>
    pipe([
      () => ({
        groupType: "ServiceDiscovery::Instance",
        livesNotFound: ({ config }) => [
          { InstanceId: "i123", ServiceId: "a1234" },
        ],
      }),
      awsResourceTest,
    ])());
  it("PrivateDnsNamespace", () =>
    pipe([
      () => ({
        groupType: "ServiceDiscovery::PrivateDnsNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest,
    ])());
  it("PublicDnsNamespace", () =>
    pipe([
      () => ({
        groupType: "ServiceDiscovery::PublicDnsNamespace",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest,
    ])());
  it("Service", () =>
    pipe([
      () => ({
        groupType: "ServiceDiscovery::Service",
        livesNotFound: ({ config }) => [{ Id: "i123" }],
      }),
      awsResourceTest,
    ])());
});
