import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html

//const { ACMPCACertificate } = require("./ACMPCACertificate");
import { ACMPCACertificateAuthority } from "./ACMPCACertificateAuthority.js";
//const { ACMPCACertificateAuthorityCertificate } = require("./ACMPCACertificateAuthorityCertificate");
import { ACMPCAPermission } from "./ACMPCAPermission.js";
import { ACMPCAPolicy } from "./ACMPCAPolicy.js";

const GROUP = "ACMPCA";

const compare = compareAws({});

export default pipe(
  () => [
    // ACMPCACertificate({})
    ACMPCACertificateAuthority({ compare }),
    // ACMPCACertificateAuthorityCertificate({})
    ACMPCAPermission({}),
    ACMPCAPolicy({}),
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
