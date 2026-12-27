import { all, applyTo, filterOut, find, get, pipe } from "riocuru";
import { account } from "@grucloud/aws-client-account/all";
import { ec2 } from "@grucloud/aws-client-ec2/all";
import { iam } from "@grucloud/aws-client-iam/all";
import { sts } from "@grucloud/aws-client-sts/all";
import {
  findProfile,
  loadFiles,
  profileName,
} from "@grucloud/node-config-provider/profiles.js";
import { emulatorOptions } from "./AwsCommon.js";

const CLIENTS = { ACCOUNT: account, EC2: ec2, IAM: iam, STS: sts };

// The settings of { profile } in the AWS files, or undefined
export const findSettings = ({ profile }) =>
  pipe({}, loadFiles, findProfile, applyTo(profileName({ profile })));

// The region configured for { profile }, or undefined
export const findProfileRegion = pipe(findSettings, get("region"));

// send({ service: "STS", action: "GetCallerIdentity", region, credentials, abortSignal })
export const send = ({
  service,
  action,
  region = "us-east-1",
  credentials,
  abortSignal,
}) =>
  pipe(
    // The emulator which gc uses, if any
    emulatorOptions(),
    ({ endpoint }) => ({ region, credentials, endpoint }),
    pipe(CLIENTS, get(service)),
    (client) => client(action, {}, { abortSignal })
  );

// The other sections of the config file
const isSection = (name) => /^(sso-session|services)\./.test(name);

// The names of the profiles of this machine
export const listProfiles = pipe(
  () => ({}),
  loadFiles,
  ({ config, credentials }) => [
    ...new Set([...config.keys(), ...credentials.keys()]),
  ],
  filterOut(isSection)
);
