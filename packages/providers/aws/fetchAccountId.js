import { STS } from "@aws-sdk/client-sts";
import { eq, get, pipe } from "riocuru";
import { retryCall } from "@grucloud/core/Retry.js";
import { createEndpointOption } from "./AwsCommon.js";
import { createRequestHandler } from "./requestHandler.js";

// Only a connection which is dropped: without network, gc must fail at once.
const isReset = eq(get("error.code"), "ECONNRESET");

const RETRY = { retryCount: 5, retryDelay: 1e3 };

const createClient = (options) =>
  new STS({ ...options, requestHandler: createRequestHandler() });

// fetchAccountId({ name: "aws" })(config) => "123456789012"
export const fetchAccountId =
  ({ name }) =>
  (config) =>
    pipe(
      createEndpointOption(config),
      createClient,
      (client) => ({
        name: `fetchAccountId ${name}`,
        fn: pipe(() => ({}), client.getCallerIdentity.bind(client)),
        shouldRetryOnException: isReset,
        config: RETRY,
      }),
      retryCall,
      get("Account")
    )();
