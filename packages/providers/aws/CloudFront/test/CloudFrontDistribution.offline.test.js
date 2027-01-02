import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import { assign, get, noop, pipe, pluck, tap } from "riocuru";
import { CloudFrontDistribution } from "../CloudFrontDistribution.js";
import { createCost } from "../../AwsCost.js";

const config = {
  region: "us-east-1",
  providerName: "aws",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const distribution = {
  Id: "DISTRIBUTION",
  live: { Origins: { Items: [{ Id: "S3-my-bucket", OriginPath: "/site" }] } },
};

const lives = { getByType: () => () => [distribution] };

const s3Object = (action) => ({
  action,
  resource: { type: "S3Object" },
  output: { Bucket: "my-bucket" },
  live: { Key: "index.html" },
});

const respond = () =>
  Promise.resolve({
    response: {
      statusCode: 201,
      headers: {},
      body: Readable.from([
        Buffer.from("<Invalidation><Id>I</Id></Invalidation>"),
      ]),
    },
  });

const deploy = (results) =>
  CloudFrontDistribution({ cost: createCost(), compare: noop }).onDeployed({
    resultCreate: { results },
    lives,
    config,
  });

// The requests sent to CloudFront, with the plans of the deployment
const requestsOf = pipe(
  assign({
    handle: ({ t }) =>
      t.mock.method(NodeHttpHandler.prototype, "handle", respond),
  }),
  tap(pipe(get("results"), deploy)),
  get("handle.mock.calls"),
  pluck("arguments.0")
);

const updated = [s3Object("UPDATE")];

const created = [s3Object("CREATE")];

describe("CloudFrontDistribution onDeployed", () => {
  it("invalidates the S3 objects which are updated", (t) =>
    pipe({ t, results: updated }, requestsOf, ([request, ...others]) => {
      assert.deepEqual(others, []);
      assert.match(request.path, /\/distribution\/DISTRIBUTION\/invalidation$/);
      assert.match(
        Buffer.from(request.body).toString(),
        /<Path>\/site\/index.html<\/Path>/
      );
    }));

  it("sends nothing when no S3 object is updated", (t) =>
    pipe({ t, results: created }, requestsOf, (requests) =>
      assert.deepEqual(requests, [])
    ));
});
