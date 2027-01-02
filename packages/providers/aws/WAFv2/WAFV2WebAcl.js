import assert from "node:assert";
import { get, pipe, tap } from "riocuru";

import { createModelWebAcls } from "./WAFV2Common.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html
export const WAFV2WebACL = ({ compare, cost }) =>
  createModelWebAcls({ compare, cost, type: "WebACL", Scope: "REGIONAL" });
