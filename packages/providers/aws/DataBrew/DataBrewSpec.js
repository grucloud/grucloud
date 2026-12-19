import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "DataBrew";

// No tags
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

// const { DataBrewDataSet } = require("./DataBrewDataSet");
// const { DataBrewJob } = require("./DataBrewJob");
// const { DataBrewProject } = require("./DataBrewProject");
// const { DataBrewRecipe } = require("./DataBrewRecipe");
// const { DataBrewRuleSet } = require("./DataBrewRuleSet");
// const { DataBrewSchedule } = require("./DataBrewSchedule");

export default pipe([
  () => [
    //
    // DataBrewDataSet({}),
    // DataBrewJob({}),
    // DataBrewProject({}),
    // DataBrewRecipe({}),
    // DataBrewRuleSet({}),
    // DataBrewSchedule({}),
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
