import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, tryCatch, not } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, unless, isEmpty, find } = rubicoX;
import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import { managedByOtherAccount } from "./ACMPCACommon.js";

const pickId = pipe([
  tap(({ CertificateAuthorityArn, Principal, SourceAccount }) => {
    assert(CertificateAuthorityArn);
    assert(Principal);
  }),
  pick(["CertificateAuthorityArn", "Principal", "SourceAccount"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html
export const ACMPCAPermission = ({ compare }) => ({
  type: "Permission",
  package: "acm-pca",
  client: "ACMPCA",
  propertiesDefault: {},
  omitProperties: ["CertificateAuthorityArn", "CreatedAt", "SourceAccount"],
  inferName:
    ({ dependenciesSpec: { certificateAuthority } }) =>
    ({ Principal }) =>
      pipe([
        tap((params) => {
          assert(certificateAuthority);
          assert(Principal);
        }),
        () => `${certificateAuthority}::${Principal}`,
      ])(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        tap((params) => {
          assert(live.Principal);
        }),
        () => live,
        get("CertificateAuthorityArn"),
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "CertificateAuthority",
          group: "ACMPCA",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append(`::${live.Principal}`),
      ])(),
  findId:
    () =>
    ({ CertificateAuthorityArn, Principal }) =>
      pipe([
        () => `${CertificateAuthorityArn}::${Principal}`,
        tap((id) => {
          assert(id);
        }),
      ])(),
  managedByOther: managedByOtherAccount,
  cannotBeDeleted: managedByOtherAccount,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    certificateAuthority: {
      type: "CertificateAuthority",
      group: "ACMPCA",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("CertificateAuthorityArn"),
          tap((id) => {
            assert(id);
          }),
        ]),
    },
  },
  getById:
    ({ endpoint }) =>
    ({ lives, config }) =>
    (live) =>
      tryCatch(
        pipe([
          tap((params) => {
            assert(endpoint);
            assert(live);
            assert(live.Principal);
          }),
          () => live,
          pick(["CertificateAuthorityArn"]),
          endpoint().listPermissions,
          get("Permissions"),
          // TODO source
          find(eq(get("Principal"), live.Principal)),
          unless(isEmpty, decorate({ endpoint, live })),
        ]),
        // TODO ResourceNotFoundException
        (error) =>
          pipe([
            tap(() => {
              assert(error);
            }),
            () => undefined,
          ])()
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#listPermissions-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "CertificateAuthority", group: "ACMPCA" },
          pickKey: pipe([
            pick(["CertificateAuthorityArn"]),
            tap((CertificateAuthorityArn) => {
              assert(CertificateAuthorityArn);
            }),
          ]),
          method: "listPermissions",
          getParam: "Permissions",
          config,
          decorate: ({ parent }) =>
            pipe([
              tap((params) => {
                assert(true);
              }),
            ]),
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#createPermission-property
  create: {
    method: "createPermission",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html#deletePermission-property
  destroy: {
    method: "deletePermission",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties,
    dependencies: { certificateAuthority },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(certificateAuthority);
        assert(properties.Principal);
      }),
      () => properties,
      defaultsDeep({
        CertificateAuthorityArn: getField(
          certificateAuthority,
          "CertificateAuthorityArn"
        ),
      }),
    ])(),
});
