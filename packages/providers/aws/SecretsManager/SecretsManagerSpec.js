import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";

import { createCost } from "../AwsCost.js";
import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { SecretsManagerSecret } from "./SecretsManagerSecret.js";
import { SecretsManagerSecretRotation } from "./SecretsManagerSecretRotation.js";

import { SecretsManagerResourcePolicy } from "./SecretsManagerResourcePolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html
const GROUP = "SecretsManager";

const cost = createCost(import.meta.dirname);

const compare = compareAws({});

export default pipe(
  () => ({ compare, cost }),
  all([
    SecretsManagerSecret,
    SecretsManagerSecretRotation,
    SecretsManagerResourcePolicy,
  ]),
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
