import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("OpenSearch", function () {
  it(
    "Domain",
    pipe(
      () => ({
        groupType: "OpenSearch::Domain",
        livesNotFound: ({ config }) => [{ DomainName: "d123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "InboundConnectionAccepter",
    pipe(
      () => ({
        groupType: "OpenSearch::InboundConnectionAccepter",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it(
    "OutboundConnection",
    pipe(
      () => ({
        groupType: "OpenSearch::OutboundConnection",
        livesNotFound: ({ config }) => [{ ConnectionId: "c1234567890" }],
      }),
      awsResourceTest
    )
  );
  it(
    "VpcEndpoint",
    pipe(
      () => ({
        groupType: "OpenSearch::VpcEndpoint",
        livesNotFound: ({ config }) => [{ VpcEndpointId: "aos-12345" }],
      }),
      awsResourceTest
    )
  );
});
