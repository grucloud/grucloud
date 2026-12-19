import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { KendraDataSource } from "./KendraDataSource.js";
import { KendraExperience } from "./KendraExperience.js";
import { KendraFaq } from "./KendraFaq.js";
import { KendraQuerySuggestionsBlockList } from "./KendraQuerySuggestionsBlockList.js";
import { KendraIndex } from "./KendraIndex.js";
import { KendraThesaurus } from "./KendraThesaurus.js";

const GROUP = "Kendra";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    KendraDataSource({ compare }),
    KendraExperience({ compare }),
    KendraFaq({ compare }),
    KendraIndex({ compare }),
    KendraQuerySuggestionsBlockList({ compare }),
    KendraThesaurus({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);
