import assert from "node:assert";
import { defaultsDeep, get, map, omit, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { KendraDataSource } from "./KendraDataSource.js";
import { KendraExperience } from "./KendraExperience.js";
import { KendraFaq } from "./KendraFaq.js";
import { KendraQuerySuggestionsBlockList } from "./KendraQuerySuggestionsBlockList.js";
import { KendraIndex } from "./KendraIndex.js";
import { KendraThesaurus } from "./KendraThesaurus.js";

const GROUP = "Kendra";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    KendraDataSource({ compare }),
    KendraExperience({ compare }),
    KendraFaq({ compare }),
    KendraIndex({ compare }),
    KendraQuerySuggestionsBlockList({ compare }),
    KendraThesaurus({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
