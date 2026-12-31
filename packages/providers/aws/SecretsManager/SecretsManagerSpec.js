import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { SecretsManagerSecret } from "./SecretsManagerSecret.js";
import { SecretsManagerSecretRotation } from "./SecretsManagerSecretRotation.js";

import { SecretsManagerResourcePolicy } from "./SecretsManagerResourcePolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html
const GROUP = "SecretsManager";

const compare = compareAws({});

export default pipe(
  () => [
    SecretsManagerSecret({ compare }),
    SecretsManagerSecretRotation({}),
    SecretsManagerResourcePolicy({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
