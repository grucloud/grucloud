import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html

//const { ACMPCACertificate } = require("./ACMPCACertificate");
import { ACMPCACertificateAuthority } from "./ACMPCACertificateAuthority.js";
//const { ACMPCACertificateAuthorityCertificate } = require("./ACMPCACertificateAuthorityCertificate");
import { ACMPCAPermission } from "./ACMPCAPermission.js";
import { ACMPCAPolicy } from "./ACMPCAPolicy.js";

const GROUP = "ACMPCA";

const compare = compareAws({});

export default pipe([
  () => [
    // ACMPCACertificate({})
    ACMPCACertificateAuthority({ compare }),
    // ACMPCACertificateAuthorityCertificate({})
    ACMPCAPermission({}),
    ACMPCAPolicy({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);
