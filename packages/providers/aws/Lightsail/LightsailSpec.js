import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "Lightsail";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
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

export default pipe([
  () => [
    LightsailBucket({}),
    LightsailCertificate({ compare }),
    LightsailContainerService({ compare }),
    LightsailDatabase({ compare }),
    LightsailDatabaseSnapshot({ compare }),
    LightsailDisk({ compare }),
    LightsailDiskAttachment({ compare }),
    //LightsailDomain({ compare }),
    LightsailInstance({ compare }),
    LightsailInstancePublicPorts({ compare }),
    LightsailKeyPair({ compare }),
    LightsailLoadBalancer(),
    LightsailLoadBalancerAttachment({ compare }),
    LightsailLoadBalancerCertificate({ compare }),
    LightsailLoadBalancerCertificateAttachment({ compare }),
    LightsailStaticIp({ compare }),
    LightsailStaticIpAttachment({ compare }),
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
