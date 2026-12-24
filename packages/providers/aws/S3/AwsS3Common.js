import { createEndpoint } from "../AwsCommon.js";

export const createS3 = () =>
  createEndpoint({ packageName: "s3", entryPoint: "S3" });
