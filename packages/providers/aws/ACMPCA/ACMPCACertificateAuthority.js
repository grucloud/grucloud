import assert from "node:assert";
import { defaultsDeep, eq, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, managedByOtherAccount } from "./ACMPCACommon.js";

const buildArn = () =>
  pipe(
    get("CertificateAuthorityArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ CertificateAuthorityArn }) => {
    assert(CertificateAuthorityArn);
  }),
  pick(["CertificateAuthorityArn"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap(({ Arn }) => {
      assert(endpoint);
      assert(Arn);
    }),
    ({ Arn, Type, ...other }) => ({
      CertificateAuthorityArn: Arn,
      CertificateAuthorityType: Type,
      ...other,
    }),
    assignTags({ buildArn: buildArn(), endpoint })
    // TODO GetCertificateAuthorityCsr
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#getCertificateAuthorityCsr-property
    // handle AccessDeniedException
  );

const pickProperties = [
  "CertificateAuthorityConfiguration",
  "CertificateAuthorityType",
  "KeyStorageSecurityStandard",
  "RevocationConfiguration",
  "UsageMode",
];

const findNameFromLive = pipe(
  get("CertificateAuthorityConfiguration.Subject.CommonName"),
  tap((CommonName) => {
    assert(CommonName);
  })
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html
export const ACMPCACertificateAuthority = ({ compare, cost }) => ({
  type: "CertificateAuthority",
  cost: cost.costOf(({ UsageMode = "GENERAL_PURPOSE" }) => [
    { name: "operation", month: ["CertificateAuthority", UsageMode] },
  ]),
  package: "acm-pca",
  client: "ACMPCA",
  propertiesDefault: { UsageMode: "GENERAL_PURPOSE" },
  omitProperties: [
    "CertificateAuthorityArn",
    "LastStateChangeAt",
    "Serial",
    "Status",
  ],
  inferName: () => pipe(findNameFromLive),
  findName: () => pipe(findNameFromLive),
  findId: () =>
    pipe(
      get("CertificateAuthorityArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  managedByOther: managedByOtherAccount,
  compare: compare({ filterAll: () => pipe(pick(pickProperties)) }),
  filterLive: ({}) => pipe(pick(pickProperties)),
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
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#updateCertificateAuthority-property
  update: {
    method: "updateCertificateAuthority",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#deleteCertificateAuthority-property
  destroy: {
    //TODO predestroy
    method: "deleteCertificateAuthority",
    pickId,
    isInstanceDown: pipe(eq(get("Status"), "DELETED")),
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
