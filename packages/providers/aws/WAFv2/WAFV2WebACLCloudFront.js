import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;
import { createModelWebAcls } from "./WAFV2Common.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html
export const WAFV2WebACLCloudFront = ({ compare }) =>
  createModelWebAcls({
    compare,
    type: "WebACLCloudFront",
    region: "us-east-1",
    Scope: "CLOUDFRONT",
  });
