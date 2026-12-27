import { eq, get, pipe } from "riocuru";
import { STS } from "@grucloud/aws-client-sts/v3";
import { retryCall } from "@grucloud/core/Retry.js";
import { createEndpointOption } from "./AwsCommon.js";
import { createRequestHandler } from "./requestHandler.js";

// Only a connection which is dropped: without network, gc must fail at once.
const isReset = eq(get("error.code"), "ECONNRESET");

const RETRY = { retryCount: 5, retryDelay: 1e3 };

// fetchAccountId({ name: "aws" })(config) => "123456789012"
export const fetchAccountId =
  ({ name }) =>
  (config) =>
    pipe(
      createEndpointOption(config),
      (options) =>
        new STS({ requestHandler: createRequestHandler(), ...options }),
      (client) => ({
        name: `fetchAccountId ${name}`,
        fn: () => client.getCallerIdentity(),
        shouldRetryOnException: isReset,
        config: RETRY,
      }),
      retryCall,
      get("Account")
    )();
