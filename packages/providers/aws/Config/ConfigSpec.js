import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Config";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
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
  () => [
    ConfigAggregationAuthorization({}),
    ConfigConfigRule({}),
    ConfigConfigurationAggregator({}),
    ConfigConfigurationRecorder({}),
    ConfigConfigurationRecorderStatus({}),
    ConfigConformancePack({}),
    ConfigDeliveryChannel({}),
    ConfigOrganizationConfigRule({}),
    ConfigOrganizationConformancePack({}),
    ConfigRemediationConfiguration({}),
  ],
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
