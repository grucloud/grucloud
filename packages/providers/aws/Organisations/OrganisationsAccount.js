import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./OrganisationsCommon.js";

const buildArn = () => get("Id");

const pickId = pipe(
  pick(["AccountId"]),
  tap(({ AccountId }) => {
    assert(AccountId);
  })
);

const decorate = ({ endpoint }) =>
  assignTags({ buildArn: buildArn(), endpoint });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html
export const OrganisationsAccount = ({}) => ({
  type: "Account",
  package: "organizations",
  client: "Organizations",
  ignoreErrorCodes: ["AccountNotFoundException"],
  managedByOther: () => () => true,
  cannotBeDeleted: () => () => true,
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("Id")),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#describeAccount-property
  getById: {
    method: "describeAccount",
    getField: "Account",
    pickId,
    decorate,
  },
  //https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#listAccounts-property
  getList: {
    method: "listAccounts",
    getParam: "Accounts",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#createAccount-property
  create: {
    method: "createAccount",
    filterPayload: pipe(({ Name, ...other }) => ({
      AccountName: Name,
      ...other,
    })),
    pickCreated: ({ payload }) => pipe(get("CreateAccountStatus")),
    isInstanceUp: pipe(() => true),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#closeAccount-property
  destroy: {
    method: "closeAccount",
    pickId,
    isInstanceDown: () => true,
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
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      })
    )(),
});
