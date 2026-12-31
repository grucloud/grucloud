import {
  all,
  get,
  isEmpty,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
  defaultsDeep,
} from "riocuru";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { Tagger, assignTags } from "./SecurityHubCommon.js";

const pickId = pipe(() => "default");

const buildArn = () => get("HubArn");

const readAccount = ({ endpoint }) =>
  tryCatch(
    pipe(
      () => ({}),
      endpoint().getEnabledStandards,
      () => ({}),
      endpoint().describeHub,
      all({ HubArn: get("HubArn"), Enable: true }),
      assignTags({ buildArn: buildArn(), endpoint })
    ),
    () => undefined
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html
export const SecurityHubAccount = () => ({
  type: "Account",
  package: "securityhub",
  client: "SecurityHub",
  propertiesDefault: { Enable: true },
  omitProperties: ["HubArn"],
  inferName: () => pipe(() => "default"),
  findName: () => pipe(() => "default"),
  findId: () => pipe(() => "default"),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  getById:
    ({ endpoint }) =>
    () =>
      readAccount({ endpoint }),
  getList: ({ endpoint }) =>
    pipe(
      readAccount({ endpoint }),
      switchCase(
        isEmpty,
        () => [],
        (result) => [result]
      )
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#createAccount-property
  create: {
    method: "enableSecurityHub",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#updateAccount-property
  update: {
    method: "enableSecurityHub",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // Custom update
  // update:
  //   ({ endpoint, getById }) =>
  //   async ({ payload, live, diff }) =>
  //     pipe([
  //       () => diff,
  //       tap.if(
  //         or([get("liveDiff.deleted.resourceTypes")]),
  //         pipe([
  //           () => payload.resourceTypes,
  //           differenceWith(isDeepEqual, resourceTypesAll),
  //           (resourceTypes) => ({
  //             accountIds: payload.accountIds,
  //             resourceTypes,
  //           }),
  //           endpoint().disable,
  //         ])
  //       ),
  //       tap.if(
  //         or([get("liveDiff.added.resourceTypes")]),
  //         pipe([() => payload, endpoint().enable])
  //       ),
  //     ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#deleteAccount-property
  destroy: {
    method: "disableSecurityHub",
    pickId,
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
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
