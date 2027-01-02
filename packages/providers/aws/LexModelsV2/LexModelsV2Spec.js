import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "LexModelsV2";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { LexModelsV2Bot } from "./LexModelsV2Bot.js";
import { LexModelsV2BotAlias } from "./LexModelsV2BotAlias.js";
import { LexModelsV2BotLocale } from "./LexModelsV2BotLocale.js";
import { LexModelsV2Intent } from "./LexModelsV2Intent.js";

export default pipe(
  () => [
    //
    LexModelsV2Bot({}),
    LexModelsV2BotAlias({}),
    LexModelsV2BotLocale({}),
    LexModelsV2Intent({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);
