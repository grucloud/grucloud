import { pipe } from "riocuru";
import { s3Presigner } from "@grucloud/aws-client-s3";
import { createClientProxy, createEndpointOption } from "../AwsCommon.js";
import { withCredentials } from "../callAwsClient.js";
import { OWN_CLIENTS } from "../ownClients.js";

export const createS3 = () => createClientProxy(OWN_CLIENTS.s3);

// config => ({ Bucket, Key }) => a URL to download the object, for 15 minutes
export const createSignObjectUrl = (config) => (input) =>
  pipe(createEndpointOption(config), withCredentials, s3Presigner, (presign) =>
    presign("GetObject", input)
  )();
