import assert from "node:assert";
import {
  and,
  defaultsDeep,
  eq,
  get,
  omit,
  pick,
  pipe,
  set,
  tap,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import { ignoreErrorMessages } from "./GuardDutyCommon.js";

const cannotBeDeleted = () => () => true;

const pickId = pipe(
  tap(({ DetectorId }) => {
    assert(DetectorId);
  }),
  pick(["DetectorId"])
);

// AWS returns both AutoEnable and AutoEnableOrganizationMembers, but only accepts one of them.
// AutoEnable is deprecated. NONE may be the default value of gc.
const omitAutoEnable = when(
  get("AutoEnableOrganizationMembers"),
  pipe(
    when(
      and(get("AutoEnable"), eq(get("AutoEnableOrganizationMembers"), "NONE")),
      set("AutoEnableOrganizationMembers", "NEW")
    ),
    omit(["AutoEnable"])
  )
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html
export const GuardDutyOrganizationConfiguration = () => ({
  type: "OrganizationConfiguration",
  package: "guardduty",
  client: "GuardDuty",
  propertiesDefault: { AutoEnableOrganizationMembers: "NONE" },
  omitProperties: ["DetectorId", "MemberAccountLimitReached", "DataSources"],
  cannotBeDeleted,
  inferName:
    ({ dependenciesSpec: { detector } }) =>
    () =>
      pipe(
        tap((params) => {
          assert(detector);
        }),
        () => detector
      )(),
  findName: ({ lives, config }) =>
    pipe(
      get("DetectorId"),
      tap((id) => {
        assert(id);
      }),
      lives.getById({
        type: "Detector",
        group: "GuardDuty",
      }),
      get("name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("DetectorId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    detector: {
      type: "Detector",
      group: "GuardDuty",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("DetectorId")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#describeOrganizationConfiguration-property
  getById: {
    method: "describeOrganizationConfiguration",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#listOrganizationConfigurations-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Detector", group: "GuardDuty" },
        pickKey: pipe(pick(["DetectorId"])),
        method: "describeOrganizationConfiguration",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap((params) => {
              assert(parent);
              assert(parent.DetectorId);
            }),
            defaultsDeep({ DetectorId: parent.DetectorId })
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#updateOrganizationConfiguration-property
  create: {
    method: "updateOrganizationConfiguration",
    filterPayload: omitAutoEnable,
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: () => true,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#updateOrganizationConfiguration-property
  update: {
    method: "updateOrganizationConfiguration",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, omitAutoEnable, defaultsDeep(pickId(live)))(),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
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
      })
    )(),
});
