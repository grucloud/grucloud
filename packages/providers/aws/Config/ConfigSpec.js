import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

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

export default pipe([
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
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
