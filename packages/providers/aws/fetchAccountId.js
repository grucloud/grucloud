import { assign, eq, get, pipe } from "riocuru";
import { sts, GetCallerIdentity } from "@grucloud/aws-client-sts";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { retryCall } from "@grucloud/core/Retry.js";
import { createEndpointOption } from "./AwsCommon.js";
import { createAwsFetch } from "./requestHandler.js";

// Only a connection which is dropped: without network, gc must fail at once.
const isReset = eq(get("error.code"), "ECONNRESET");

// Native STS has no internal retries. Allow the previous five groups of three attempts.
const RETRY = { retryCount: 15, retryDelay: 1e3 };

// fetchAccountId({ name: "aws" })(config) => "123456789012"
export const fetchAccountId =
  ({ name }) =>
  (config) =>
    pipe(
      createEndpointOption(config),
      assign({
        credentials: get("credentials", () => fromNodeProviderChain()),
        fetch: () => createAwsFetch(),
      }),
      sts,
      (client) => ({
        name: `fetchAccountId ${name}`,
        fn: () => client(GetCallerIdentity),
        shouldRetryOnException: isReset,
        config: RETRY,
      }),
      retryCall,
      get("Account")
    )();
