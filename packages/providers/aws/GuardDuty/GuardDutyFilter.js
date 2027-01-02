import assert from "node:assert";
import { append, defaultsDeep, eq, get, objOf, pick, pipe, tap } from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { ignoreErrorMessages, Tagger } from "./GuardDutyCommon.js";

const buildArn =
  ({ config }) =>
  ({ DetectorId, FilterName }) =>
    `arn:${config.partition}:guardduty:${
      config.region
    }:${config.accountId()}:detector/${DetectorId}/filter/${FilterName}`;

const pickId = pipe(
  tap(({ DetectorId, FilterName }) => {
    assert(DetectorId);
    assert(FilterName);
  }),
  pick(["DetectorId", "FilterName"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ Name, ...other }) => ({ FilterName: Name, ...other })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html
export const GuardDutyFilter = ({ cost }) => ({
  type: "Filter",
  cost: cost.free,
  package: "guardduty",
  client: "GuardDuty",
  propertiesDefault: {},
  omitProperties: ["DetectorId"],
  inferName:
    ({ dependenciesSpec: { detector } }) =>
    ({ FilterName }) =>
      pipe(
        tap((params) => {
          assert(detector);
        }),
        () => `${detector}::${FilterName}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        get("DetectorId"),
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "Detector",
          group: "GuardDuty",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append("::"),
        append(live.FilterName)
      )(),
  findId:
    () =>
    ({ DetectorId, FilterName }) =>
      pipe(() => `${DetectorId}::${FilterName}`)(),
  dependencies: {
    detector: {
      type: "Detector",
      group: "GuardDuty",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("DetectorId")),
    },
  },
  //ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#getFilter-property
  getById: {
    method: "getFilter",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#listFilters-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Detector", group: "GuardDuty" },
        pickKey: pipe(pick(["DetectorId"])),
        method: "listFilters",
        getParam: "FilterNames",
        config,
        decorate: () => pipe(objOf("FilterName"), getById),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#createFilters-property
  create: {
    // filterPayload: ({ DetectorId, ...payload }) =>
    //   pipe([() => ({ DetectorId, AccountDetails: [payload] })])(),
    method: "createFilter",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#deleteFilter-property
  destroy: {
    method: "deleteFilter",
    pickId,
    ignoreErrorMessages,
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
    dependencies: { detector },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(detector);
      }),
      () => otherProps,
      defaultsDeep({
        DetectorId: getField(detector, "DetectorId"),
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
