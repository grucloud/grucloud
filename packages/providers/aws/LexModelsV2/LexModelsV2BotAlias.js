import assert from "node:assert";
import { getField } from "@grucloud/core/ProviderCommon.js";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  first,
  get,
  identity,
  isEmpty,
  isIn,
  map,
  not,
  or,
  pick,
  pipe,
  pluck,
  tap,
  unless,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./LexModelsV2Common.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ botAliasId, botId }) => {
    assert(botAliasId);
    assert(botId);
  }),
  pick(["botId", "botAliasId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// AWS creates TestBotAlias with each bot, always with this id, and deletes it with the bot
const managedByOther = () => eq(get("botAliasId"), "TSTALIASID");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html
export const LexModelsV2BotAlias = () => ({
  type: "BotAlias",
  package: "lex-models-v2",
  client: "LexModelsV2",
  propertiesDefault: {},
  managedByOther,
  omitProperties: ["botId", "botAliasHistoryEvents", "parentBotNetworks"],
  inferName: () =>
    pipe(
      get("botAliasName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("botAliasName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("botAliasId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException", "AccessDeniedException"],
  dependencies: {
    bot: {
      type: "Bot",
      group: "LexModelsV2",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("botId"),
          tap((botId) => {
            assert(botId);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html#describeBotAlias-property
  getById: {
    method: "describeBotAlias",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html#listBotAliass-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Bot", group: "LexModelsV2" },
        pickKey: pipe(
          tap(({ botId }) => {
            assert(botId);
          }),
          pick(["botId"])
        ),
        method: "listBotAliases",
        getParam: "botAliasSummaries",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap(({ botAliasId }) => {
              assert(botAliasId);
              assert(parent.botId);
            }),
            defaultsDeep(pipe(parent, pick(["botId"]))),
            getById({})
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html#createBotAlias-property
  create: {
    method: "createBotAlias",
    pickCreated: ({ payload }) => pipe(identity),
    isInstanceUp: pipe(get("botAliasStatus"), isIn(["Available"])),
    isInstanceError: pipe(get("botAliasStatus"), isIn(["Failed"])),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html#updateBotAlias-property
  update: {
    method: "updateBotAlias",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LexModelsV2.html#deleteBotAlias-property
  destroy: {
    method: "deleteBotAlias",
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
    properties: { tags, ...otherProps },
    dependencies: { bot },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(bot);
      }),
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
        botId: getField(bot, "botId"),
      })
    )(),
});
