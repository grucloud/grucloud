import { assign, get, pipe, unless } from "riocuru";
import { s3Presigner, GetObject } from "@grucloud/aws-client-s3";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { createEndpoint, createEndpointOption } from "../AwsCommon.js";

export const createS3 = () =>
  createEndpoint({ packageName: "s3", entryPoint: "S3" });

const withCredentials = unless(
  get("credentials"),
  assign({ credentials: () => fromNodeProviderChain() })
);

// config => ({ Bucket, Key }) => a URL to download the object, for 15 minutes
export const createSignObjectUrl = (config) => (input) =>
  pipe(createEndpointOption(config), withCredentials, s3Presigner, (presign) =>
    presign(GetObject, input)
  )();
