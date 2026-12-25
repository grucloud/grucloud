import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { ECRRepository } from "./EcrRepository.js";
import { ECRRegistry } from "./EcrRegistry.js";

const GROUP = "ECR";

const tagsKey = "tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    ECRRegistry({ compare }),
    ECRRepository({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
