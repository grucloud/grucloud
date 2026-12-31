import assert from "node:assert";
import { assign, defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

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

export default pipe(
  () => [
    CloudFrontContinuousDeploymentPolicy({ compare }),
    CloudFrontCachePolicy({ compare }),
    CloudFrontDistribution({ compare }),
    CloudFrontFunction({ compare }),
    CloudFrontKeyGroup({ compare }),
    CloudFrontMonitoringSubscription({ compare }),
    CloudFrontOriginAccessControl({ compare }),
    CloudFrontOriginRequestPolicy({ compare }),
    CloudFrontOriginAccessIdentity({ compare }),
    CloudFrontPublicKey({ compare }),
    CloudFrontResponseHeadersPolicy({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ compare: compare({}) }),
      assign({ group: () => GROUP })
    )
  )
);
