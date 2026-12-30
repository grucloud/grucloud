import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  find,
  get,
  identity,
  isEmpty,
  isIn,
  map,
  not,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  unless,
  when,
  startsWith,
} from "riocuru";
import { updateResourceArray } from "@grucloud/core/updateResourceArray.js";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./RDSCommon.js";

const isDefaultParameterGroup = pipe(
  get("OptionGroupName"),
  startsWith("default:")
);

const managedByOther = () => pipe(isDefaultParameterGroup);

const buildArn = () =>
  pipe(
    get("OptionGroupArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ OptionGroupName }) => {
    assert(OptionGroupName);
  }),
  pick(["OptionGroupName"])
);

const sortBy = (key) =>
  callProp("toSorted", (a, b) => a[key].localeCompare(b[key]));

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
    assign({
      Options: pipe(
        get("Options"),
        map(
          pipe(
            omit(["OptionDescription", "Permanent", "Persistent"]),
            omitIfEmpty([
              "DBSecurityGroupMemberships",
              "VpcSecurityGroupMemberships",
            ]),
            assign({
              OptionSettings: pipe(
                get("OptionSettings", []),
                filter(
                  and(
                    get("Value"),
                    get("IsModifiable"),
                    not(eq(get("Value"), get("DefaultValue")))
                  )
                ),
                map(pick(["Name", "Value"])),
                sortBy("Name")
              ),
            }),
            omitIfEmpty(["OptionSettings"])
          )
        ),
        sortBy("OptionName")
      ),
    })
  );

const modifyOptionGroupAdd = ({ endpoint, live }) =>
  pipe(
    (OptionToInclude) => ({
      OptionsToInclude: [OptionToInclude],
      OptionGroupName: live.OptionGroupName,
      ApplyImmediately: true,
    }),
    endpoint().modifyOptionGroup
  );

const modifyOptionGroupRemove = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live.OptionGroupName);
    }),
    ({ OptionName }) => ({
      OptionsToRemove: [OptionName],
      OptionGroupName: live.OptionGroupName,
      ApplyImmediately: true,
    }),
    endpoint().modifyOptionGroup
  );

// AWS describes the options and settings: these properties cannot be modified
const comparableOptions = when(
  get("Options"),
  assign({
    Options: pipe(
      get("Options"),
      map(
        pipe(
          omit(["OptionDescription", "Permanent", "Persistent"]),
          assign({
            OptionSettings: pipe(
              get("OptionSettings", []),
              map(pick(["Name", "Value"])),
              sortBy("Name")
            ),
          })
        )
      ),
      sortBy("OptionName")
    ),
  })
);

const findSettingNames = (target) => (option) =>
  pipe(
    target,
    get("Options", []),
    find(eq(get("OptionName"), option.OptionName)),
    get("OptionSettings", []),
    pluck("Name")
  );

const isSettingOf = (names) => pipe(get("Name"), isIn(names));

const pickSettings = ({ option, names }) =>
  pipe(option, get("OptionSettings", []), filter(isSettingOf(names)));

// AWS returns all the settings, the target may only have some of them
const omitOtherSettings = ({ target }) =>
  when(
    get("Options"),
    assign({
      Options: pipe(
        get("Options"),
        map(
          assign({
            OptionSettings: pipe(
              all({ option: identity, names: findSettingNames(target) }),
              pickSettings
            ),
          })
        )
      ),
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html
export const RDSOptionGroup = ({ compare }) => ({
  type: "OptionGroup",
  package: "rds",
  client: "RDS",
  propertiesDefault: {},
  propertiesRemovable: ["Options"],
  omitProperties: [
    "VpcId",
    "AllowsVpcAndNonVpcInstanceMemberships",
    "OptionGroupArn",
    "SourceAccountId",
    "SourceOptionGroup",
    "CopyTimestamp",
  ],
  inferName: () =>
    pipe(
      get("OptionGroupName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("OptionGroupName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("OptionGroupName"),
      tap((id) => {
        assert(id);
      })
    ),
  compare: compare({
    filterAll: () => comparableOptions,
    filterLive: omitOtherSettings,
  }),
  managedByOther,
  cannotBeDeleted: managedByOther,
  ignoreErrorCodes: ["OptionGroupNotFoundFault"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#describeOptionGroups-property
  getById: {
    method: "describeOptionGroups",
    getField: "OptionGroupsList",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#describeOptionGroups-property
  getList: {
    method: "describeOptionGroups",
    getParam: "OptionGroupsList",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#createOptionGroup-property
  create: {
    method: "createOptionGroup",
    pickCreated: ({ payload }) => pipe(() => payload),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          get("Options", []),
          tap((id) => {
            assert(id);
          }),
          unless(isEmpty, map(modifyOptionGroupAdd({ endpoint, live })))
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#modifyOptionGroup-property
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => ({ payload, live, diff }),
        updateResourceArray({
          endpoint,
          arrayPath: "Options",
          onAdd: modifyOptionGroupAdd,
          onRemove: modifyOptionGroupRemove,
        })
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#deleteOptionGroup-property
  destroy: {
    method: "deleteOptionGroup",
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
