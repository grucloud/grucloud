import { map, pipe } from "riocuru";
import { operations, s3, s3Presigner } from "@grucloud/aws-client-s3";
import { createClientProxy, createEndpointOption } from "../AwsCommon.js";
import { callAwsClient, withCredentials } from "../callAwsClient.js";

const toMethodName = (action) => action[0].toLowerCase() + action.slice(1);

// "GetBucketAcl" => ["getBucketAcl", (input) => output]
const toMethod = (client) => (action) => [
  toMethodName(action),
  callAwsClient({ name: "S3", client, action }),
];

const createClient = pipe(
  withCredentials,
  s3,
  (client) => pipe(operations, map(toMethod(client))),
  Object.fromEntries
);

export const createS3 = () =>
  createClientProxy({ name: "S3", create: createClient });

// config => ({ Bucket, Key }) => a URL to download the object, for 15 minutes
export const createSignObjectUrl = (config) => (input) =>
  pipe(createEndpointOption(config), withCredentials, s3Presigner, (presign) =>
    presign("GetObject", input)
  )();
