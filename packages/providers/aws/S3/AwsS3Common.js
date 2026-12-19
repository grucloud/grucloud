import { createEndpoint } from "../AwsCommon.js";

export const createS3 = () => createEndpoint("s3", "S3");
