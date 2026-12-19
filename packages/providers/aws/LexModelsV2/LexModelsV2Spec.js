import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "LexModelsV2";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { LexModelsV2Bot } from "./LexModelsV2Bot.js";
import { LexModelsV2BotAlias } from "./LexModelsV2BotAlias.js";
import { LexModelsV2BotLocale } from "./LexModelsV2BotLocale.js";
import { LexModelsV2Intent } from "./LexModelsV2Intent.js";

export default pipe([
  () => [
    //
    LexModelsV2Bot({}),
    LexModelsV2BotAlias({}),
    LexModelsV2BotLocale({}),
    LexModelsV2Intent({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
