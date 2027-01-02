import assert from "node:assert/strict";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, identity, map, noop, pipe, tap } from "riocuru";

import { createDirectory, generateCode } from "../../gencodeTester.js";
import {
  AwsCertificate,
  getCommonNameFromCertificate,
} from "../AwsCertificate.js";
import { createCost } from "../../AwsCost.js";

const certificatePem = `-----BEGIN CERTIFICATE-----
MIICfzCCAegCCQDxxeXw914Y2DANBgkqhkiG9w0BAQsFADCBgzELMAkGA1UEBhMC
SU4xEzARBgNVBAgMCldlc3RiZW5nYWwxEDAOBgNVBAcMB0tvbGthdGExFDASBgNV
BAoMC1BhbmNvLCBJbmMuMRUwEwYDVQQDDAxSb2hpdCBQcmFzYWQxIDAeBgkqhkiG
9w0BCQEWEXJvZm9mb2ZAZ21haWwuY29tMB4XDTIwMDkwOTA1NTExN1oXDTIwMTAw
OTA1NTExN1owgYMxCzAJBgNVBAYTAklOMRMwEQYDVQQIDApXZXN0YmVuZ2FsMRAw
DgYDVQQHDAdLb2xrYXRhMRQwEgYDVQQKDAtQYW5jbywgSW5jLjEVMBMGA1UEAwwM
Um9oaXQgUHJhc2FkMSAwHgYJKoZIhvcNAQkBFhFyb2ZvZm9mQGdtYWlsLmNvbTCB
nzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEAt/EfcF3FG4TneOBWr4JhOUdyuCXm
Dhy5yO3VKtQfPxr+5d0joCSnn/5vYDNSr1MfedZmqVxrXFoMAdPCd71BNmDmeLVi
QK61WREtASP0ZhQMoUBT+R3Fpdy0jPS0YoT/fBd96CJCmgsQOS8Tq5IKVeB61MyC
kwAQ2Goe0T3sdVkCAwEAATANBgkqhkiG9w0BAQsFAAOBgQATe6ixdAjoV7BSHgRX
bXM2+IZLq8kq3s7ck0EZrRVhsivutcaZwDXRCCinB+OlPedbzXwNZGvVX0nwPYHG
BfiXwdiuZeVJ88ni6Fm6RhoPtu2QF1UExfBvSXuMBgR+evp+e3QadNpGx6Ppl1aC
hWF6W2H9+MAlU7yvtmCQQuZmfQ==
-----END CERTIFICATE-----`;

const spec = {
  ...AwsCertificate({ cost: createCost(), compare: () => noop }),
  group: "ACM",
  groupType: "ACM::Certificate",
};

const imported = {
  CertificateArn: "arn:server",
  DomainName: "server",
  SubjectAlternativeNames: ["server"],
  Type: "IMPORTED",
  Certificate: certificatePem,
  CertificateChain: "the chain",
};

const readIn = (file) => (directory) =>
  readFile(path.join(directory, file), "utf-8");

const readCode = readIn("resources.js");

const listPki = (directory) => readdir(path.join(directory, "pki"));

const writeIn = (file) => (text) => (directory) =>
  writeFile(path.join(directory, file), text);

const joinPki = (directory) => path.join(directory, "pki");

const createPkiDirectory = pipe(joinPki, mkdir);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const createPki = pipe(
  createDirectory,
  tap(createPkiDirectory),
  tap(writeIn("pki/server.crt")(certificatePem))
);

const FILES = {
  privateKeyFile: "pki/server.key",
  certificateFile: "pki/server.crt",
  certificateChainFile: "pki/server.ca.crt",
};

const Tags = [{ Key: "Name", Value: "server" }];

// Returns what is sent to AWS
const importFrom = (workingDirectory) =>
  spec.create({
    endpoint: () => ({
      importCertificate: identity,
      requestCertificate: noop,
    }),
    getById: () => noop,
  })({ payload: { ...FILES, Tags }, programOptions: { workingDirectory } });

describe("AwsCertificate", function () {
  it(
    "X509Certificate subject",
    pipe(
      () => certificatePem,
      getCommonNameFromCertificate,
      tap((CN) => {
        assert.equal(CN, "Rohit Prasad");
      })
    )
  );

  it("gencode writes an imported certificate, and the paths of its files", (t) =>
    pipe(
      { spec, lives: [imported] },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      all({
        code: readCode,
        files: listPki,
        certificate: readIn("pki/server.crt"),
        chain: readIn("pki/server.ca.crt"),
      }),
      ({ code, files, certificate, chain }) => {
        assert.match(code, /privateKeyFile: "pki\/server\.key"/);
        assert.match(code, /certificateFile: "pki\/server\.crt"/);
        assert.match(code, /certificateChainFile: "pki\/server\.ca\.crt"/);
        assert.doesNotMatch(code, /DomainName|BEGIN CERTIFICATE/);
        assert.deepEqual(files, ["server.ca.crt", "server.crt"]);
        assert.equal(certificate, certificatePem);
        assert.equal(chain, "the chain");
      }
    ));

  it("gencode has no chain for a self-signed certificate", (t) =>
    pipe(
      {
        spec,
        lives: [
          { ...imported, DomainName: "*.my.org", CertificateChain: undefined },
        ],
      },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      all({ code: readCode, files: listPki }),
      ({ code, files }) => {
        assert.match(code, /certificateFile: "pki\/_\.my\.org\.crt"/);
        assert.doesNotMatch(code, /certificateChainFile/);
        assert.deepEqual(files, ["_.my.org.crt"]);
      }
    ));

  it("gencode keeps the files which are already there", (t) =>
    pipe(
      createPki,
      tap(() => t.mock.method(console, "log", noop)),
      (directory) => ({
        spec,
        directory,
        lives: [{ ...imported, Certificate: "another one" }],
      }),
      generateCode,
      readIn("pki/server.crt"),
      assertEqual(certificatePem)
    )());

  it("gencode writes the domains of a certificate issued by AWS", (t) =>
    pipe(
      {
        spec,
        lives: [
          {
            CertificateArn: "arn:my.org",
            DomainName: "my.org",
            SubjectAlternativeNames: ["my.org", "*.my.org"],
            Type: "AMAZON_ISSUED",
          },
        ],
      },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      readCode,
      (code) => {
        assert.match(code, /DomainName: "my\.org"/);
        assert.match(
          code,
          /SubjectAlternativeNames: \["my\.org", "\*\.my\.org"\]/
        );
        assert.doesNotMatch(code, /File:/);
      }
    ));

  it("the name comes from the certificate, in the directory of the project", () =>
    pipe(
      createPki,
      (workingDirectory) =>
        spec.inferName({ programOptions: { workingDirectory } })(FILES),
      assertEqual("Rohit Prasad")
    )());

  it("imports the content of the files", () =>
    pipe(
      createPki,
      tap(writeIn("pki/server.key")("the key")),
      tap(writeIn("pki/server.ca.crt")("the chain")),
      importFrom,
      assertEqual({
        PrivateKey: Buffer.from("the key"),
        Certificate: Buffer.from(certificatePem),
        CertificateChain: Buffer.from("the chain"),
        Tags,
      })
    )());

  it("says which private key is missing", () =>
    pipe(
      createPki,
      tap(writeIn("pki/server.ca.crt")("the chain")),
      (directory) =>
        assert.rejects(importFrom(directory), {
          message: /AWS never returns it: copy it to .*pki\/server\.key$/,
        })
    )());

  it("gencode ignores the certificates which are neither used nor ours", () =>
    pipe(
      [
        { usedBy: [], managedByUs: false },
        { usedBy: [], managedByUs: true },
        { usedBy: [{}], managedByUs: false },
      ],
      map(spec.ignoreResource({})),
      assertEqual([true, false, false])
    ));
});
