import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { AwsCertificate } from "./AwsCertificate.js";

const GROUP = "ACM";

const compare = compareAws({});

export default pipe(
  () => [
    //
    AwsCertificate({ compare }),
  ],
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
