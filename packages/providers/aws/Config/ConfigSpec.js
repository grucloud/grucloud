import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "Config";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost();
//
import { ConfigAggregationAuthorization } from "./ConfigAggregationAuthorization.js";

import { ConfigConfigRule } from "./ConfigConfigRule.js";
import { ConfigConfigurationAggregator } from "./ConfigConfigurationAggregator.js";
import { ConfigConfigurationRecorder } from "./ConfigConfigurationRecorder.js";
import { ConfigConfigurationRecorderStatus } from "./ConfigConfigurationRecorderStatus.js";
import { ConfigConformancePack } from "./ConfigConformancePack.js";
import { ConfigDeliveryChannel } from "./ConfigDeliveryChannel.js";
import { ConfigOrganizationConfigRule } from "./ConfigOrganizationConfigRule.js";
import { ConfigOrganizationConformancePack } from "./ConfigOrganizationConformancePack.js";
import { ConfigRemediationConfiguration } from "./ConfigRemediationConfiguration.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    ConfigAggregationAuthorization,
    ConfigConfigRule,
    ConfigConfigurationAggregator,
    ConfigConfigurationRecorder,
    ConfigConfigurationRecorderStatus,
    ConfigConformancePack,
    ConfigDeliveryChannel,
    ConfigOrganizationConfigRule,
    ConfigOrganizationConformancePack,
    ConfigRemediationConfiguration,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
