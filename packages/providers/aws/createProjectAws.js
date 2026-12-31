import assert from "assert";
import { ec2, DescribeRegions } from "@grucloud/aws-client-ec2";
import { sts, GetCallerIdentity } from "@grucloud/aws-client-sts";
import { fromIni } from "@grucloud/credential-providers";
import { saveProfile } from "@grucloud/node-config-provider/saveProfile.js";
import {
  all,
  and,
  applyTo,
  assign,
  eq,
  find,
  findIndex,
  get,
  isEmpty,
  isIn,
  map,
  memoize,
  not,
  objOf,
  or,
  pipe,
  reject,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { findProfileRegion, findSettings, send } from "./awsClients.js";
import { openTarget } from "@grucloud/core/utils/shellRun.js";
import {
  withSpinner,
  promptOrExit,
} from "@grucloud/core/cli/providers/createProjectCommon.js";

const createConfig = ({ profile, partition }) =>
  pipe(
    tap(() => {
      assert(partition);
    }),
    () => `const pkg = require("./package.json");
module.exports = () => ({
  projectName: pkg.name,
  // includeGroups: ["EC2", "ECS", "IAM", "KMS", "RDS"],
  // excludeGroups: [],
  credentials: { profile: "${profile}" },
  partition: "${partition}"
});
`
  )();

const PARTITIONS = [
  { title: "aws", description: "Public AWS partition" },
  { title: "aws-us-gov", description: "AWS US GovCloud" },
  { title: "aws-cn", description: " AWS China." },
];

const notEmpty = switchCase(isEmpty, "should not be empty", true);

const promptMfaCode = (serial) =>
  promptOrExit({
    type: "text",
    message: `The MFA code of ${serial}`,
    validate: notEmpty,
  });

const promptAccessKeyId = pipe(
  () => ({
    type: "text",
    message: "AWS Access Key ID",
    validate: notEmpty,
  }),
  promptOrExit
);

const promptSecretKey = pipe(
  () => ({
    type: "password",
    message: "AWS Secret Access Key",
    validate: notEmpty,
  }),
  promptOrExit
);

const initialRegionIndex = ({ currentRegion, regions }) =>
  pipe(
    tap((params) => {
      assert(regions);
    }),
    () => regions,
    findIndex(eq(get("RegionName"), currentRegion)),
    when(eq(-1), 0)
  )();

const promptProfile = pipe(
  ({ profile = "" }) => ({
    type: "text",
    message: "The AWS profile",
    initial: profile,
  }),
  promptOrExit
);

const promptPartition = pipe(
  () => PARTITIONS,
  map(
    all({
      title: get("title"),
      description: get("description"),
      value: get("title"),
    })
  ),
  (choices) => ({
    type: "select",
    message: "Select a partition",
    choices,
    initial: 0,
  }),
  promptOrExit
);

const fromEnvironment = () => ({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  sessionToken: process.env.AWS_SESSION_TOKEN,
});

const hasKeys = and(get("accessKeyId"), get("secretAccessKey"));

// As the aws CLI: the keys of the environment are used without a profile only.
const isEnvironment = and(isEmpty, pipe(fromEnvironment, hasKeys));

// One provider by profile: an MFA code is asked once.
export const credentialsOf = memoize()(
  switchCase(
    isEnvironment,
    () => () => Promise.resolve(fromEnvironment()),
    pipe((profile) => ({ profile, mfaCodeProvider: promptMfaCode }), fromIni)
  )
);

// The regions of the account of { profile, regionMain }
export const describeRegions = ({ profile = "", regionMain }) =>
  pipe(
    { textStart: "List the AWS regions" },
    withSpinner,
    applyTo(() =>
      send({
        client: ec2,
        operation: DescribeRegions,
        region: regionMain,
        credentials: credentialsOf(profile),
      })
    ),
    get("Regions")
  );

const promptRegion = pipe(
  assign({ regions: describeRegions, currentRegion: findProfileRegion }),
  ({ regions, currentRegion, profile }) =>
    pipe(
      regions,
      map(
        all({
          title: get("RegionName"),
          description: get("RegionName"),
          value: get("RegionName"),
        })
      ),
      (choices) => ({
        type: "select",
        limit: 40,
        message: "Select a region",
        choices,
        initial: initialRegionIndex({ regions, currentRegion }),
      }),
      promptOrExit,
      unless(
        isEmpty,
        tap((region) => saveProfile({ region }, { profile }))
      )
    )
);

const SECURITY_CREDENTIALS =
  "https://console.aws.amazon.com/iam/home#/security_credentials";

// Asks for the keys, and saves them in the profile
const configureKeys = ({ profile = "" }) =>
  pipe(
    tap(() => {
      console.log(
        "Create and retrieve the AWS Access Key ID and AWS Secret Access Key by visiting the following page:"
      );
    }),
    () => ({
      type: "confirm",
      message: `Open ${SECURITY_CREDENTIALS}`,
      initial: true,
    }),
    promptOrExit,
    objOf("confirmOpen"),
    tap.if(get("confirmOpen"), () => openTarget(SECURITY_CREDENTIALS)),
    assign({ aws_access_key_id: promptAccessKeyId }),
    assign({ aws_secret_access_key: promptSecretKey }),
    ({ aws_access_key_id, aws_secret_access_key }) =>
      saveProfile({ aws_access_key_id, aws_secret_access_key }, { profile }),
    // The previous keys are kept in memory
    () => credentialsOf.cache.delete(profile)
  )();

const getIdentity = ({ profile, regionMain }) =>
  pipe(
    {
      textStart: "Get the AWS account",
      textEnd: ({ result }) => `AWS Account is ${result.Account}`,
    },
    withSpinner,
    applyTo(() =>
      send({
        client: sts,
        operation: GetCallerIdentity,
        region: regionMain,
        credentials: credentialsOf(profile),
      })
    )
  );

// As the aws CLI, for a caller which does not know the region
const findRegion = pipe(
  all([
    get("regionMain"),
    () => process.env.AWS_REGION,
    () => process.env.AWS_DEFAULT_REGION,
    get("settings.region"),
    () => "us-east-1",
  ]),
  find(Boolean)
);

// New keys do not help: these ones are used first, or with them.
const hasOtherSource = or(
  pipe(get("profile"), isEnvironment),
  get("settings.aws_session_token"),
  get("settings.sso_session"),
  get("settings.sso_start_url"),
  get("settings.role_arn"),
  get("settings.credential_process"),
  get("settings.login_session")
);

const WRONG_KEYS = [
  "CredentialsProviderError",
  "InvalidClientTokenId",
  "UnrecognizedClientException",
  "SignatureDoesNotMatch",
  "ExpiredToken",
];

const isWrongKeys = pipe(get("error.name"), isIn(WRONG_KEYS));

const canAskKeys = and(isWrongKeys, not(hasOtherSource));

const toMessage = pipe(get("error.message"), objOf("error"));

const notFound = ({ profile }) => ({
  error: `The config profile (${profile}) could not be found`,
});

// The commands reject with { displayed, message }, where message is the error.
const toError = when(get("displayed"), get("message"));

// The account of { profile, regionMain }, or { error } when it cannot be used.
// Without keys, or with wrong ones, it asks for them.
export const isAuthenticated = pipe(
  ({ profile = "", regionMain }) => ({ profile, regionMain }),
  assign({ settings: findSettings }),
  assign({ regionMain: findRegion }),
  switchCase(
    and(get("profile"), not(get("settings"))),
    notFound,
    tryCatch(
      pipe(
        // Before the spinner: it may ask for an MFA code
        tap(({ profile }) => credentialsOf(profile)()),
        getIdentity
      ),
      pipe(
        (error, context) => ({ ...context, error: toError(error) }),
        switchCase(
          canAskKeys,
          pipe(tap(configureKeys), (context) => isAuthenticated(context)),
          toMessage
        )
      )
    )
  )
);

const checkAuthentication = pipe(
  isAuthenticated,
  when(get("error"), ({ error }) => reject(new Error(error)))
);

const inferRegionMainFromPartition = pipe(
  switchCase(
    eq(get("partition"), "aws-us-gov"),
    "us-gov-west-1",
    eq(get("partition"), "aws-cn"),
    "cn-north-1",
    "us-east-1"
  )
);

export const createProjectAws = ({}) =>
  pipe(
    tap.if(get("dirs.providerDirectory"), ({ dirs }) => {
      console.log(
        `Initializing AWS provider in directory: ${dirs.providerDirectory}`
      );
    }),
    assign({ partition: promptPartition }),
    assign({
      regionMain: inferRegionMainFromPartition,
    }),
    assign({ profile: promptProfile }),
    tap(checkAuthentication),
    assign({ region: promptRegion }),
    assign({ config: createConfig })
  );
