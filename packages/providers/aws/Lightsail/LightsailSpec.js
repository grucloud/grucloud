import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "Lightsail";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);
import { LightsailBucket } from "./LightsailBucket.js";

import { LightsailCertificate } from "./LightsailCertificate.js";
import { LightsailContainerService } from "./LightsailContainerService.js";
import { LightsailDatabase } from "./LightsailDatabase.js";
import { LightsailDatabaseSnapshot } from "./LightsailDatabaseSnapshot.js";
import { LightsailDisk } from "./LightsailDisk.js";
import { LightsailDiskAttachment } from "./LightsailDiskAttachment.js";
import { LightsailDomain } from "./LightsailDomain.js";
import { LightsailInstance } from "./LightsailInstance.js";
import { LightsailInstancePublicPorts } from "./LightsailInstancePublicPorts.js";

import { LightsailKeyPair } from "./LightsailKeyPair.js";
import { LightsailLoadBalancer } from "./LightsailLoadBalancer.js";
import { LightsailLoadBalancerCertificate } from "./LightsailLoadBalancerCertificate.js";
import { LightsailLoadBalancerCertificateAttachment } from "./LightsailLoadBalancerCertificateAttachment.js";

import { LightsailLoadBalancerAttachment } from "./LightsailLoadBalancerAttachment.js";

import { LightsailStaticIp } from "./LightsailStaticIp.js";
import { LightsailStaticIpAttachment } from "./LightsailStaticIpAttachment.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    LightsailBucket,
    LightsailCertificate,
    LightsailContainerService,
    LightsailDatabase,
    LightsailDatabaseSnapshot,
    LightsailDisk,
    LightsailDiskAttachment,
    //LightsailDomain({ compare }),
    LightsailInstance,
    LightsailInstancePublicPorts,
    LightsailKeyPair,
    LightsailLoadBalancer,
    LightsailLoadBalancerAttachment,
    LightsailLoadBalancerCertificate,
    LightsailLoadBalancerCertificateAttachment,
    LightsailStaticIp,
    LightsailStaticIpAttachment,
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
