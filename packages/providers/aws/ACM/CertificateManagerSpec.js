import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { AwsCertificate } from "./AwsCertificate.js";

const GROUP = "ACM";

const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    AwsCertificate,
  ]),
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
