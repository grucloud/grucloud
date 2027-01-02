import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACMPCA.html

//const { ACMPCACertificate } = require("./ACMPCACertificate");
import { ACMPCACertificateAuthority } from "./ACMPCACertificateAuthority.js";
//const { ACMPCACertificateAuthorityCertificate } = require("./ACMPCACertificateAuthorityCertificate");
import { ACMPCAPermission } from "./ACMPCAPermission.js";
import { ACMPCAPolicy } from "./ACMPCAPolicy.js";

const GROUP = "ACMPCA";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    // ACMPCACertificate
    ACMPCACertificateAuthority,
    // ACMPCACertificateAuthorityCertificate
    ACMPCAPermission,
    ACMPCAPolicy,
  ]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
