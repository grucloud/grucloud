import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./SSMContactsCommon.js";

const buildArn = () =>
  pipe([
    get("ContactId"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ ContactId }) => {
    assert(ContactId);
  }),
  pick(["ContactId"]),
]);

const toContactId = pipe([
  tap(({ ContactArn }) => {
    assert(ContactArn);
  }),
  ({ ContactArn, ...other }) => ({
    ContactId: ContactArn,
    ...other,
  }),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn({ config }), endpoint }),
    toContactId,
  ]);

const filterPayload = pipe([assign({ Plan: () => ({}) })]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html
export const SSMContactsContact = () => ({
  type: "Contact",
  package: "ssm-contacts",
  client: "SSMContacts",
  propertiesDefault: {},
  omitProperties: ["ContactId", "Plan"],
  inferName: () =>
    pipe([
      get("Alias"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("Alias"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("ContactId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["ResourceNotFoundException", "ValidationException"],
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html#getContact-property
  getById: {
    method: "getContact",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html#listContacts-property
  getList: {
    method: "listContacts",
    getParam: "Contacts",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html#createContact-property
  create: {
    filterPayload,
    method: "createContact",
    pickCreated: ({ payload }) => pipe([toContactId]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html#updateContact-property
  update: {
    method: "updateContact",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, filterPayload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSMContacts.html#deleteContact-property
  destroy: {
    method: "deleteContact",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
        Plan: {},
      }),
    ])(),
});
