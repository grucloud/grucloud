import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, callProp, identity } = rubicoX;

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

const pickId = pipe([
  tap((params) => {
    assert(true);
  }),
  () => ({}),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    omitIfEmpty(["ExternalDataFilteringAllowList", "TrustedResourceOwners"]),
  ]);

const cannotBeDeleted = () => () => true;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LakeFormation.html
export const LakeFormationDataLakeSettings = () => ({
  type: "DataLakeSettings",
  package: "lakeformation",
  client: "LakeFormation",
  propertiesDefault: {
    AllowExternalDataFiltering: false,
    Parameters: {
      CROSS_ACCOUNT_VERSION: "3",
    },
  },
  omitProperties: [],
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  inferName: ({}) => pipe([() => "default"]),
  findName: ({ lives, config }) => pipe([() => "default"]),
  findId: () => pipe([() => "default"]),
  // dependencies: {
  //   accountAdmins: { type: "Account", group: "Organisations", list: true },
  // },
  ignoreErrorCodes: ["EntityNotFoundException"],
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      assign({
        DataLakeAdmins: pipe([
          get("DataLakeAdmins"),
          map(
            assign({
              DataLakePrincipalIdentifier: pipe([
                get("DataLakePrincipalIdentifier"),
                replaceAccountAndRegion({ lives, providerConfig }),
              ]),
            })
          ),
        ]),
      }),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LakeFormation.html#getDataLakeSettings-property
  getById: {
    method: "getDataLakeSettings",
    getField: "DataLakeSettings",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LakeFormation.html#listDataLakeSettingss-property
  getList: {
    method: "getDataLakeSettings",
    getParam: "DataLakeSettings",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LakeFormation.html#putDataLakeSettings-property
  update: {
    method: "putDataLakeSettings",
    filterParams: ({ payload, diff, live }) =>
      pipe([
        () => ({ DataLakeSettings: payload }),
        tap((params) => {
          assert(true);
        }),
      ])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LakeFormation.html#deleteDataLakeSettings-property
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      tap((params) => {
        assert(true);
      }),
    ])(),
});
