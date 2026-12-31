import assert from "node:assert";
import {
  append,
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  pick,
  pipe,
  tap,
  tryCatch,
  unless,
} from "riocuru";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";
import { Tagger, assignTags } from "./ControlTowerCommon.js";

// https://docs.aws.amazon.com/controltower/latest/userguide/controls.html

const buildArn = () => get("arn");

const pickId = pipe(
  tap(({ targetIdentifier, controlIdentifier }) => {
    assert(controlIdentifier);
    assert(targetIdentifier);
  }),
  pick(["targetIdentifier", "controlIdentifier"])
);

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live);
      assert(live.Arn);
    }),
    defaultsDeep({ targetIdentifier: live.Arn }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ControlTower.html
export const ControlTowerControl = () => ({
  type: "Control",
  package: "controltower",
  client: "ControlTower",
  propertiesDefault: {},
  omitProperties: ["targetIdentifier"],
  inferName:
    ({ dependenciesSpec: { organisationalUnit } }) =>
    ({ controlIdentifier }) =>
      pipe(
        tap((params) => {
          assert(organisationalUnit);
          assert(controlIdentifier);
        }),
        () => `${organisationalUnit}::${controlIdentifier}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        get("targetIdentifier"),
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "OrganisationalUnit",
          group: "Organisations",
        }),
        get("name"),
        append(`::${live.controlIdentifier}`)
      )(),
  findId: () =>
    pipe(
      get("controlIdentifier"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    organisationalUnit: {
      type: "OrganisationalUnit",
      group: "Organisations",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("targetIdentifier"),
          tap((targetIdentifier) => {
            assert(targetIdentifier);
          })
        ),
    },
  },
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "AuthorizerConfigurationException",
    "ValidationException",
  ],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        controlIdentifier: pipe(
          get("controlIdentifier"),
          replaceAccountAndRegion({ lives, providerConfig })
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ControlTower.html#listEnabledControls-property
  getById:
    ({ client, endpoint }) =>
    ({}) =>
    (live) =>
      pipe(
        tryCatch(
          pipe(
            tap((params) => {
              assert(live);
              assert(live.targetIdentifier);
            }),
            () => live,
            pick(["targetIdentifier"]),
            endpoint().listEnabledControls,
            get("enabledControls"),
            find(eq(get("controlIdentifier"), live.controlIdentifier)),
            unless(isEmpty, decorate({ endpoint, live }))
          ),
          //TODO  ResourceNotFoundException
          (error) =>
            pipe(
              tap(() => {
                assert(error);
              }),
              () => undefined
            )()
        )
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ControlTower.html#listEnabledControls-property
  getList: ({ client, endpoint, config }) =>
    pipe(
      {
        parent: { type: "OrganisationalUnit", group: "Organisations" },
        pickKey: pipe(
          tap(({ Arn }) => {
            assert(Arn);
          }),
          ({ Arn }) => ({ targetIdentifier: Arn })
        ),
        method: "listEnabledControls",
        getParam: "enabledControls",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap((params) => {
              assert(parent.Arn);
            }),
            defaultsDeep({ targetIdentifier: parent.Arn })
          ),
      },
      client.getListWithParent
    ),
  create: {
    method: "enableControl",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: () => true,
  },
  // Custom update
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => diff
        // disableControl
        // enableControl
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ControlTower.html#deleteControl-property
  destroy: {
    method: "disableControl",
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
    properties: { tags, ...otherProps },
    dependencies: { organisationalUnit },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(organisationalUnit);
      }),
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
      defaultsDeep({
        targetIdentifier: getField(organisationalUnit, "Arn"),
      })
    )(),
});
