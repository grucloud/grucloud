import assert from "node:assert";
import rubico from "rubico";
const { tap, map, pipe } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { ECRRepository } from "./EcrRepository.js";
import { ECRRegistry } from "./EcrRegistry.js";

const GROUP = "ECR";

const tagsKey = "tags";
const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    ECRRegistry({ compare }),
    ECRRepository({ compare }),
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
