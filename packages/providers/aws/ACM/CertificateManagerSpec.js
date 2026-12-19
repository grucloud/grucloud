import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { AwsCertificate } from "./AwsCertificate.js";

const GROUP = "ACM";

const compare = compareAws({});

export default pipe([
  () => [
    //
    AwsCertificate({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
