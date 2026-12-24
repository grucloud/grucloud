import {
  all,
  and,
  callProp,
  get,
  isEmpty,
  not,
  pipe,
  switchCase,
} from "riocuru";
import { createHttpClient } from "@grucloud/http-client";

// Finds { accessKeyId, secretAccessKey, sessionToken } to store the results of a command.

// The address that ECS gives to the containers which have a role
const ECS_URL = "http://169.254.170.2";

const readContainerRole = ({ env, fetch }) =>
  pipe(
    createHttpClient({ baseURL: ECS_URL, timeout: 5e3, fetch }),
    callProp("get", env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI),
    get("data"),
    all({
      accessKeyId: get("AccessKeyId"),
      secretAccessKey: get("SecretAccessKey"),
      sessionToken: get("Token"),
    })
  );

const has = (name) => not(pipe(get(["env", name]), isEmpty));

// The role of the container comes before AWS_ACCESS_KEY_ID, which may be the key of the project that gc deploys.
export const findAwsCredentials = switchCase(
  and(has("S3_AWSAccessKeyId"), has("S3_AWSSecretKey")),
  all({
    accessKeyId: get("env.S3_AWSAccessKeyId"),
    secretAccessKey: get("env.S3_AWSSecretKey"),
  }),
  has("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI"),
  readContainerRole,
  and(has("AWS_ACCESS_KEY_ID"), has("AWS_SECRET_ACCESS_KEY")),
  all({
    accessKeyId: get("env.AWS_ACCESS_KEY_ID"),
    secretAccessKey: get("env.AWS_SECRET_ACCESS_KEY"),
    sessionToken: get("env.AWS_SESSION_TOKEN"),
  }),
  () =>
    Promise.reject(
      new Error(
        "no AWS credentials to upload to S3: set S3_AWSAccessKeyId and S3_AWSSecretKey, or give a role to the ECS task"
      )
    )
);
