import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

const defaultName = "default";

const decorate = ({ endpoint, index }) =>
  pipe([
    when(
      eq(() => index, 0),
      defaultsDeep({ Name: defaultName, IsDefault: true })
    ),
    defaultsDeep({ Index: index }),
  ]);

const cannotBeDeleted = () => () => true;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html
export const SSOAdminInstance = ({ compare }) => ({
  type: "Instance",
  package: "sso-admin",
  client: "SSOAdmin",
  ignoreErrorCodes: [],
  inferName: () => pipe([() => defaultName]),
  findName: () => pipe([() => defaultName]),
  findId: () => pipe([get("InstanceArn")]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#listInstances-property
  getList: {
    method: "listInstances",
    getParam: "Instances",
    decorate,
  },
  propertiesDefault: {},
  omitProperties: ["IdentityStoreId", "InstanceArn", "Index", "IsDefault"],

  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
});
