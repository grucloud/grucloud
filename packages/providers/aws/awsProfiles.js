import { once } from "node:events";
import { createRequire } from "node:module";
import { fromIni } from "@aws-sdk/credential-providers";
import { loadConfig } from "@aws-sdk/node-config-provider";
import { get, isEmpty, pipe, tryCatch, when } from "riocuru";
import {
  createCheckProfiles,
  createCheckWithSpinner,
} from "@grucloud/core/cli/providers/awsProfiles.js";
import { emulatorOptions } from "./AwsCommon.js";
import { createRequestHandler } from "./requestHandler.js";

const require = createRequire(import.meta.url);

const CONCURRENCY = 50;
const TIMEOUT = 15e3;

const REQUESTS = {
  identity: {
    packageName: "@aws-sdk/client-sts",
    client: "STS",
    method: "getCallerIdentity",
  },
  aliases: {
    packageName: "@aws-sdk/client-iam",
    client: "IAM",
    method: "listAccountAliases",
  },
  contact: {
    packageName: "@aws-sdk/client-account",
    client: "Account",
    method: "getContactInformation",
  },
};

const createClient = ({ profile, packageName, client }) =>
  new (require(packageName)[client])({
    region: "us-east-1",
    credentials: fromIni({ profile }),
    requestHandler: createRequestHandler(),
    ...emulatorOptions(),
  });

const createSignal = (timeout) => AbortSignal.timeout(timeout);

const rejectOnAbort = (signal) =>
  pipe(once(signal, "abort"), () => Promise.reject(signal.reason));

// The credentials may come from a command which never ends: the time includes them
const withTimeout = (fn) =>
  pipe(
    TIMEOUT,
    createSignal,
    (abortSignal) => [fn({ abortSignal }), rejectOnAbort(abortSignal)],
    (promises) => Promise.race(promises)
  );

// The message is on the last line, it is shown when the error is not a known one
const toCliError = ({ name, code = "", message }) => ({
  code: 1,
  stderr: `${name} ${code}\n${message}`,
});

const sendRequest = ({ profile, request }) =>
  pipe(REQUESTS, get(request), ({ method, ...options }) =>
    withTimeout((httpOptions) =>
      createClient({ profile, ...options })[method]({}, httpOptions)
    )
  );

const send = tryCatch(
  sendRequest,
  pipe(toCliError, (error) => Promise.reject(error))
);

// The same credentials as gc, without a process of the aws CLI for each request
export const checkProfiles = createCheckProfiles({
  send,
  concurrency: CONCURRENCY,
});

export const checkWithSpinner = createCheckWithSpinner(checkProfiles);

// The region configured for this profile, or undefined
const readRegion = tryCatch(
  (profile) => loadConfig({ configFileSelector: get("region") }, { profile })(),
  () => undefined
);

const DEFAULT_PROFILE = "default";

// The region which gc uses for this profile: its own one, or the one of the default profile
export const findRegion = pipe(
  readRegion,
  when(isEmpty, () => readRegion(DEFAULT_PROFILE))
);
