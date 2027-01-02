import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import {
  all,
  assign,
  get,
  identity,
  isEmpty,
  map,
  pipe,
  pluck,
  tap,
} from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { createAwsService } from "../../AwsService.js";
import { createCost } from "../../AwsCost.js";
import { CloudHSMV2Cluster } from "../CloudHSMV2Cluster.js";

const POLICY = { Type: "DAYS", Value: "7" };

const PROPERTIES = {
  BackupPolicy: "DEFAULT",
  HsmType: "hsm1.medium",
  Mode: "FIPS",
  NetworkType: "IPV4",
  BackupRetentionPolicy: POLICY,
};

const LIVE = {
  ...PROPERTIES,
  ClusterId: "cluster-1",
  VpcId: "vpc-1",
  State: "ACTIVE",
  Hsms: [],
};

const TARGET = {
  ...PROPERTIES,
  SubnetIds: ["subnet-1"],
  Tags: [{ Key: "Name", Value: "cluster" }],
};

const spec = createAwsService({
  ...CloudHSMV2Cluster({ cost: createCost() }),
  compare: compareAws({})({}),
});

const lives = { getById: () => () => ({ name: "vpc" }) };

const config = {
  region: "us-east-1",
  retryDelay: 1,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const toResponse = (body) => ({
  response: { statusCode: 200, headers: {}, body: JSON.stringify(body) },
});

const toRequest = ({ headers, body }) => ({
  target: headers["x-amz-target"],
  input: JSON.parse(body),
});

const toTarget = (changes) => ({ ...TARGET, ...changes });

const compareWithLive = (target) =>
  pipe({ ...spec, target, live: LIVE }, spec.compare);

const updateCluster = ({ payload, diff }) =>
  spec.Client({ spec, config }).update({
    name: "cluster::vpc",
    payload,
    diff,
    live: LIVE,
    lives,
    compare: spec.compare,
    programOptions: {},
  });

// Updates the cluster without any request to AWS: "afterwards" has the clusters that it gives.
// Gives the requests, and the answers that were not read.
const update = ({ t, changes, afterwards }) =>
  pipe(
    afterwards,
    map((live) => ({ Clusters: [live] })),
    (clusters) => [{}, ...clusters],
    all({
      unread: identity,
      handle: (unread) =>
        t.mock.method(
          NodeHttpHandler.prototype,
          "handle",
          pipe(() => unread.shift(), toResponse)
        ),
      payload: () => toTarget(changes),
    }),
    assign({ diff: pipe(get("payload"), compareWithLive) }),
    tap(updateCluster),
    assign({
      requests: pipe(
        get("handle.mock.calls"),
        pluck("arguments.0"),
        map(toRequest)
      ),
    })
  );

describe("CloudHSMV2 Cluster update", () => {
  it("sends the new type, and waits for the end of the modification", (t) =>
    pipe(
      {
        t,
        changes: { HsmType: "hsm2m.medium" },
        afterwards: [
          { ...LIVE, State: "MODIFY_IN_PROGRESS" },
          { ...LIVE, State: "MODIFY_IN_PROGRESS", HsmType: "hsm2m.medium" },
          { ...LIVE, HsmType: "hsm2m.medium" },
        ],
      },
      update,
      ({ requests: [modify, ...others], unread }) => {
        assert.match(modify.target, /\.ModifyCluster$/);
        assert.deepEqual(modify.input, {
          ClusterId: "cluster-1",
          HsmType: "hsm2m.medium",
        });
        assert.equal(others.length, 3);
        assert(isEmpty(unread));
      }
    ));

  it("sends the whole retention policy", (t) =>
    pipe(
      {
        t,
        changes: { BackupRetentionPolicy: { Type: "DAYS", Value: "14" } },
        afterwards: [
          { ...LIVE, BackupRetentionPolicy: { Type: "DAYS", Value: "14" } },
        ],
      },
      update,
      get("requests"),
      pluck("input"),
      ([input]) =>
        assert.deepEqual(input, {
          ClusterId: "cluster-1",
          BackupRetentionPolicy: { Type: "DAYS", Value: "14" },
        })
    ));

  it("refuses to change what AWS cannot modify", (t) =>
    assert.throws(
      () => update({ t, changes: { Mode: "NON_FIPS" }, afterwards: [] }),
      { message: "AWS cannot change Mode on an existing CloudHSM cluster" }
    ));
});
