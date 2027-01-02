import assert from "node:assert";
import { all, assign, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { CloudFrontContinuousDeploymentPolicy } from "./CloudFrontContinuousDeploymentPolicy.js";

import { CloudFrontDistribution } from "./CloudFrontDistribution.js";
import { CloudFrontOriginAccessIdentity } from "./CloudFrontOriginAccessIdentity.js";
import { CloudFrontCachePolicy } from "./CloudFrontCachePolicy.js";
import { CloudFrontFunction } from "./CloudFrontFunction.js";

import { CloudFrontKeyGroup } from "./CloudFrontKeyGroup.js";
import { CloudFrontMonitoringSubscription } from "./CloudFrontMonitoringSubscription.js";
import { CloudFrontOriginAccessControl } from "./CloudFrontOriginAccessControl.js";

import { CloudFrontOriginRequestPolicy } from "./CloudFrontOriginRequestPolicy.js";

import { CloudFrontPublicKey } from "./CloudFrontPublicKey.js";

import { CloudFrontResponseHeadersPolicy } from "./CloudFrontResponseHeadersPolicy.js";

const GROUP = "CloudFront";
const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    CloudFrontContinuousDeploymentPolicy,
    CloudFrontCachePolicy,
    CloudFrontDistribution,
    CloudFrontFunction,
    CloudFrontKeyGroup,
    CloudFrontMonitoringSubscription,
    CloudFrontOriginAccessControl,
    CloudFrontOriginRequestPolicy,
    CloudFrontOriginAccessIdentity,
    CloudFrontPublicKey,
    CloudFrontResponseHeadersPolicy,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ compare: compare({}) }),
      assign({ group: () => GROUP })
    )
  )
);
