import assert from "node:assert";
import { all, defaultsDeep, get, map, omit, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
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
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([
    KendraDataSource,
    KendraExperience,
    KendraFaq,
    KendraIndex,
    KendraQuerySuggestionsBlockList,
    KendraThesaurus,
  ]),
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
