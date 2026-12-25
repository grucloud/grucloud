import assert from "node:assert/strict";
import { it } from "node:test";
import { applyTo, forEach, map, pipe } from "riocuru";
import { camelCase, pascalCase, snakeCase } from "../changeCase.js";

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const cases = [
  // input, camelCase, pascalCase, snakeCase
  ["", "", "", ""],
  ["--", "", "", ""],
  ["name", "name", "Name", "name"],
  ["Target", "target", "Target", "target"],
  ["VirtualMachine", "virtualMachine", "VirtualMachine", "virtual_machine"],
  ["sa_my-account", "saMyAccount", "SaMyAccount", "sa_my_account"],
  [
    "cert-manager:leader",
    "certManagerLeader",
    "CertManagerLeader",
    "cert_manager_leader",
  ],
  ["getHTTPServer", "getHttpServer", "GetHttpServer", "get_http_server"],
  [
    "publicIPAddress",
    "publicIpAddress",
    "PublicIpAddress",
    "public_ip_address",
  ],
  [
    "adminPasswordV2",
    "adminPasswordV2",
    "AdminPasswordV2",
    "admin_password_v2",
  ],
  ["x509Certificate", "x509Certificate", "X509Certificate", "x509_certificate"],
  ["v1.2-beta", "v1_2Beta", "V1_2Beta", "v1_2_beta"],
  ["10-eu west", "10EuWest", "10EuWest", "10_eu_west"],
  [" __already_snake__ ", "alreadySnake", "AlreadySnake", "already_snake"],
  ["été ÉcoleÀ", "étéÉcoleÀ", "ÉtéÉcoleÀ", "été_école_à"],
];

pipe(
  cases,
  forEach(([input, ...expected]) =>
    it(`converts "${input}"`, () =>
      pipe(
        [camelCase, pascalCase, snakeCase],
        map(applyTo(input)),
        deepEqualTo(expected)
      ))
  )
);

it("rejects a missing value", () => {
  assert.throws(() => camelCase(undefined), TypeError);
});
