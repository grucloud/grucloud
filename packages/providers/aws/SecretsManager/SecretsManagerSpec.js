import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { SecretsManagerSecret } from "./SecretsManagerSecret.js";
import { SecretsManagerSecretRotation } from "./SecretsManagerSecretRotation.js";

import { SecretsManagerResourcePolicy } from "./SecretsManagerResourcePolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html
const GROUP = "SecretsManager";

const compare = compareAws({});

export default pipe([
  () => [
    SecretsManagerSecret({ compare }),
    SecretsManagerSecretRotation({}),
    SecretsManagerResourcePolicy({ compare }),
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
