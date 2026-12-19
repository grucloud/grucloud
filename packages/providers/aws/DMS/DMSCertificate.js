import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, pluck } = rubicoX;

import { buildTags } from "../AwsCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger, listTagsForResource } from "./DMSCommon.js";

const buildArn = () =>
  pipe([
    get("CertificateArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ CertificateArn }) => {
    assert(CertificateArn);
  }),
  pick(["CertificateArn"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    listTagsForResource({ endpoint, buildArn: buildArn() }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html
export const DMSCertificate = ({ compare }) => ({
  type: "Certificate",
  package: "database-migration-service",
  client: "DatabaseMigrationService",
  propertiesDefault: {},
  omitProperties: [
    "CertificateCreationDate",
    "CertificateArn",
    "CertificateOwner",
    "ValidFromDate",
    "ValidToDate",
    "SigningAlgorithm",
    "KeyLength",
  ],
  inferName: () =>
    pipe([
      get("CertificateIdentifier"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("CertificateIdentifier"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("CertificateArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {},
  ignoreErrorCodes: ["ResourceNotFoundFault"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#describeCertificates-property
  getById: {
    method: "describeCertificates",
    getField: "Certificates",
    pickId: pipe([
      tap(({ CertificateArn }) => {
        assert(CertificateArn);
      }),
      ({ CertificateArn }) => ({
        Filters: [
          {
            Name: "certificate-arn",
            Values: [CertificateArn],
          },
        ],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#describeCertificates-property
  getList: {
    method: "describeCertificates",
    getParam: "Certificates",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#importCertificate-property
  create: {
    method: "importCertificate",
    pickCreated: ({ payload }) => pipe([get("Certificate")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#deleteCertificate-property
  destroy: {
    method: "deleteCertificate",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
