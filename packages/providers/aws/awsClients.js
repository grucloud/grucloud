import { all, applyTo, filterOut, find, get, pipe } from "riocuru";
import {
  findProfile,
  loadFiles,
  profileName,
} from "@grucloud/node-config-provider/profiles.js";
import { emulatorOptions } from "./AwsCommon.js";

// The settings of { profile } in the AWS files, or undefined
export const findSettings = ({ profile }) =>
  pipe({}, loadFiles, findProfile, applyTo(profileName({ profile })));

// The region configured for { profile }, or undefined
export const findProfileRegion = pipe(findSettings, get("region"));

// send({ client: sts, operation: GetCallerIdentity, region, credentials, abortSignal })
export const send = ({
  client,
  operation,
  region = "us-east-1",
  credentials,
  abortSignal,
}) =>
  pipe(
    // The emulator which gc uses, if any
    emulatorOptions(),
    ({ endpoint }) => ({ region, credentials, endpoint }),
    client,
    (request) => request(operation, {}, { abortSignal })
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
