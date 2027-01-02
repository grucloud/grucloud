import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { identity, map, noop, pipe, pluck } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { AwsCertificate } from "../AwsCertificate.js";
import { createCost } from "../../AwsCost.js";

const spec = {
  type: "Certificate",
  group: "ACM",
  groupType: "ACM::Certificate",
};

const list = (certificates) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(() => ({
    listCertificates: () => ({ CertificateSummaryList: certificates }),
  })).getList({
    ...AwsCertificate({ cost: createCost(), compare: () => noop }).getList,
    getById: () => identity,
  })({ lives: {} });

const toCertificate = ({ Status, InUseBy = [] }) => ({
  CertificateArn: `arn:${Status}`,
  DomainName: "server",
  Status,
  InUseBy,
});

const listArns = pipe(map(toCertificate), list, pluck("CertificateArn"));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("ACM certificates list", () => {
  it("ignores the ones which can no longer be used", () =>
    pipe(
      [
        { Status: "EXPIRED" },
        { Status: "VALIDATION_TIMED_OUT" },
        { Status: "FAILED" },
        { Status: "REVOKED" },
        { Status: "ISSUED" },
        { Status: "PENDING_VALIDATION" },
      ],
      listArns,
      assertEqual(["arn:ISSUED", "arn:PENDING_VALIDATION"])
    ));

  it("keeps an expired one which is still used", () =>
    pipe(
      [{ Status: "EXPIRED", InUseBy: ["arn:load-balancer"] }],
      listArns,
      assertEqual(["arn:EXPIRED"])
    ));
});
