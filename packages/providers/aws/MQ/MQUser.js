import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe([pick(["BrokerId", "Username"])]);

export const MQUser = ({}) => ({
  package: "mq",
  client: "Mq",
  //TODO find broker name from id
  findName: () => pipe([get("Username")]),
  findId: () => pipe([({ BrokerId, Username }) => `${BrokerId}::${Username}`]),
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#describeUser-property
  getById: {
    method: "describeUser",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#createUser-property
  create: {
    method: "createUser",
    pickCreated: ({ payload }) => identity,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#updateUser-property
  update: {
    method: "updateUser",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, defaultsDeep({ BrokerId: live.BrokerId })])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#deleteUser-property
  destroy: {
    method: "deleteUser",
    pickId,
    isInstanceDown: eq(get("Pending.PendingChange"), "DELETE"),
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MQ.html#listUsers-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "Broker", group: "MQ" },
          pickKey: pipe([pick(["BrokerId"])]),
          method: "listUsers",
          getParam: "Users",
          config,
          decorate: ({ parent }) =>
            pipe([
              defaultsDeep({
                BrokerId: parent.BrokerId,
              }),
              getById,
            ]),
        }),
    ])(),
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
  }) => pipe([() => otherProps, defaultsDeep({})])(),
});
