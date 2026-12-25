import assert from "assert";
import { EOL } from "os";
import {
  all,
  append,
  assign,
  callProp,
  eq,
  findIndex,
  get,
  includes,
  isEmpty,
  map,
  objOf,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { openTarget } from "../../utils/shellRun.js";
import { execCommandShell, promptOrExit } from "./createProjectCommon.js";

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

const buildProfileOption = switchCase(isEmpty, "", prepend("--profile "));

const awsExecCommand =
  ({ displayText, textEnd } = {}) =>
  (command) =>
    pipe(
      () => `aws ${command}`,
      execCommandShell({
        transform: append(" --output json"),
        displayText,
        textEnd,
      })
    )();

const AWS_NOT_INSTALLED =
  "The aws CLI is not installed.\nVisit https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html to install the aws CLI\n";

// The commands reject with { displayed, message }, where message is what the command wrote on stderr.
const errorMessage = pipe(get("message"), String);

const isAwsPresent = tap(
  pipe(
    () => "--version",
    tryCatch(
      pipe(
        awsExecCommand({
          textEnd: pipe(
            ({ textStart, result = "" }) =>
              `${textStart}\n${result.replace(EOL, "")}`
          ),
        })
      ),
      pipe(
        errorMessage,
        when(includes("not found"), AWS_NOT_INSTALLED),
        (message) => {
          console.error(message);
          process.exit(-1);
        }
      )
    )
  )
);

const promptAccessKeyId = pipe(
  () => ({
    type: "text",
    message: "AWS Access Key ID",
    validate: switchCase(isEmpty, `should not be empty`, true),
  }),
  promptOrExit
);

const promptSecretKey = pipe(
  () => ({
    type: "password",
    message: "AWS Secret Access Key",
    validate: switchCase(isEmpty, `should not be empty`, true),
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

const promptRegion = pipe(
  assign({
    regions: pipe(
      ({ profile, regionMain }) =>
        `ec2 describe-regions --region ${regionMain} ${buildProfileOption(
          profile
        )}`,
      awsExecCommand(),
      get("Regions")
    ),
  }),
  assign({
    currentRegion: tryCatch(
      pipe(
        ({ profile }) => `configure get region ${buildProfileOption(profile)}`,
        awsExecCommand(),
        callProp("replace", EOL, ""),
        when(includes("undefined"), undefined)
      ),
      () => undefined
    ),
  }),
  ({ regions, currentRegion, profile }) =>
    pipe(
      () => regions,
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
        tap((region) =>
          pipe(
            () =>
              `configure set region ${region} ${buildProfileOption(profile)}`,
            awsExecCommand()
          )()
        )
      )
    )()
);

const execAwsConfigure = ({ profile = "" }) =>
  pipe(
    tap((params) => {
      console.log(
        "Create and retrieve the AWS Access Key ID and AWS Secret Access Key by visiting the following page:"
      );
    }),
    () => ({
      type: "confirm",
      message: `Open https://console.aws.amazon.com/iam/home#/security_credentials`,
      initial: true,
    }),
    promptOrExit,
    objOf("confirmOpen"),
    tap.if(
      get("confirmOpen"),
      pipe(
        () => "https://console.aws.amazon.com/iam/home#/security_credentials",
        openTarget
      )
    ),
    assign({
      AWSAccessKeyId: promptAccessKeyId,
    }),
    assign({
      AWSSecretKey: promptSecretKey,
    }),
    tap(({ AWSAccessKeyId, AWSSecretKey }) =>
      pipe(
        tap((params) => {
          assert(AWSAccessKeyId);
          assert(AWSSecretKey);
        }),
        () =>
          `configure set aws_access_key_id ${AWSAccessKeyId} ${buildProfileOption(
            profile
          )}`,
        awsExecCommand(),
        () =>
          `configure set aws_secret_access_key ${AWSSecretKey} ${buildProfileOption(
            profile
          )}`,
        awsExecCommand({
          displayText: `aws configure set aws_secret_access_key XXXXXXXXXXXXXXX ${buildProfileOption(
            profile
          )}`,
        })
      )()
    )
  );

const isAuthenticated = ({ profile = "", regionMain = "us-east-1" }) =>
  pipe(
    () =>
      `sts get-caller-identity --region ${regionMain} ${buildProfileOption(
        profile
      )}`,
    tryCatch(
      pipe(
        awsExecCommand({
          textEnd: pipe(
            ({ textStart, result }) =>
              `${textStart}\nAWS Account is ${result.Account}`
          ),
        })
      ),
      pipe(
        switchCase(
          pipe(errorMessage, includes("could not be found")),
          pipe(errorMessage, objOf("error")),
          pipe(
            execAwsConfigure({ profile }),
            () => ({ profile }),
            isAuthenticated
          )
        )
      )
    )
  )();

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
    tap(isAwsPresent),
    assign({ partition: promptPartition }),
    assign({
      regionMain: inferRegionMainFromPartition,
    }),
    assign({ profile: promptProfile }),
    tap(isAuthenticated),
    assign({ region: promptRegion }),
    assign({ config: createConfig })
  );

export { awsExecCommand, isAwsPresent, isAuthenticated };
