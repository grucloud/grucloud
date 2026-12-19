import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, managedByOtherAccount } from "./ACMPCACommon.js";

const buildArn = () =>
  pipe([
    get("CertificateAuthorityArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ CertificateAuthorityArn }) => {
    assert(CertificateAuthorityArn);
  }),
  pick(["CertificateAuthorityArn"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap(({ Arn }) => {
      assert(endpoint);
      assert(Arn);
    }),
    ({ Arn, Type, ...other }) => ({
      CertificateAuthorityArn: Arn,
      CertificateAuthorityType: Type,
      ...other,
    }),
    // TODO GetCertificateAuthorityCsr
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#getCertificateAuthorityCsr-property
    // handle AccessDeniedException
  ]);

const pickProperties = [
  "CertificateAuthorityConfiguration",
  "CertificateAuthorityType",
  "KeyStorageSecurityStandard",
  "RevocationConfiguration",
  "UsageMode",
];

const findNameFromLive = pipe([
  tap((params) => {
    assert(true);
  }),
  get("CertificateAuthorityConfiguration.Subject.CommonName"),
  tap((CommonName) => {
    assert(CommonName);
  }),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html
export const ACMPCACertificateAuthority = ({ compare }) => ({
  type: "CertificateAuthority",
  package: "acm-pca",
  client: "ACMPCA",
  propertiesDefault: { UsageMode: "GENERAL_PURPOSE" },
  omitProperties: [
    "CertificateAuthorityArn",
    "OwnerAccount",
    "CreatedAt",
    "LastStateChangeAt",
    "Serial",
    "Status",
    "NotBefore",
    "NotAfter",
    "FailureReason",
    "RestorableUntil",
  ],
  inferName: () => pipe([findNameFromLive]),
  findName: () => pipe([findNameFromLive]),
  findId: () =>
    pipe([
      get("CertificateAuthorityArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  managedByOther: managedByOtherAccount,
  compare: compare({ filterAll: () => pipe([pick(pickProperties)]) }),
  filterLive: ({}) =>
    pipe([
      tap((params) => {
        assert(true);
      }),
      pick(pickProperties),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#getCertificateAuthority-property
  getById: {
    method: "describeCertificateAuthority",
    getField: "CertificateAuthority",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#listCertificateAuthoritys-property
  getList: {
    method: "listCertificateAuthorities",
    getParam: "CertificateAuthorities",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#createCertificateAuthority-property
  create: {
    method: "createCertificateAuthority",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#updateCertificateAuthority-property
  update: {
    method: "updateCertificateAuthority",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#deleteCertificateAuthority-property
  destroy: {
    //TODO predestroy
    method: "deleteCertificateAuthority",
    pickId,
    isInstanceDown: pipe([eq(get("Status"), "DELETED")]),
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
