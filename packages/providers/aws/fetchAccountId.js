import { eq, get, pipe } from "riocuru";
import { sts } from "@grucloud/aws-client-sts";
import { retryCall } from "@grucloud/core/Retry.js";
import { createEndpointOption } from "./AwsCommon.js";
import { callAwsClient, withCredentials } from "./callAwsClient.js";

// Only a connection which is dropped: without network, gc must fail at once.
const isReset = eq(get("error.code"), "ECONNRESET");

const RETRY = { retryCount: 5, retryDelay: 1e3 };

// fetchAccountId({ name: "aws" })(config) => "123456789012"
export const fetchAccountId =
  ({ name }) =>
  (config) =>
    pipe(
      createEndpointOption(config),
      withCredentials,
      sts,
      (client) => ({
        name: `fetchAccountId ${name}`,
        fn: pipe(
          () => ({}),
          callAwsClient({ name: "STS", client, action: "GetCallerIdentity" })
        ),
        shouldRetryOnException: isReset,
        config: RETRY,
      }),
      retryCall,
      get("Account")
    )();
