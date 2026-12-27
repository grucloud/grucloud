import { identity, isPlainObject, map, omit, pipe, switchCase } from "riocuru";
import * as iam from "@grucloud/aws-client-iam";
import * as s3 from "@grucloud/aws-client-s3";
import { callAwsClient, withCredentials } from "./callAwsClient.js";

const toMethodName = (action) => action[0].toLowerCase() + action.slice(1);

// "GetBucketAcl" => ["getBucketAcl", (input) => output]
const toMethod =
  ({ name, client, onOutput }) =>
  (action) => [
    toMethodName(action),
    pipe(callAwsClient({ name, client, action }), onOutput),
  ];

// The options of a client => an object with a function for each operation, as the AWS SDK
const createOwnClient = ({ name, client, operations, onOutput = identity }) =>
  pipe(
    withCredentials,
    client,
    (client) => pipe(operations, map(toMethod({ name, client, onOutput }))),
    Object.fromEntries
  );

// The fields that the previous client did not have: they would be differences in a plan.
const NEW_IAM_FIELDS = [
  "AssertionEncryptionMode",
  "ContextProvider",
  "IdentityCenterInstanceArn",
  "IdentityStoreArn",
  "IsTrustedIdentityPropagationEnabled",
  "MaxSigninSessionDuration",
  "PrivateKeyList",
  "SAMLKeyHashes",
  "SAMLProviderUUID",
  "SourceRoleTemplate",
];

const omitNewFields = (value) =>
  pipe(
    value,
    switchCase(
      Array.isArray,
      map(omitNewFields),
      isPlainObject,
      pipe(omit(NEW_IAM_FIELDS), map(omitNewFields)),
      identity
    )
  );

// By name of package: @aws-sdk/client-iam is not used
export const OWN_CLIENTS = {
  iam: {
    name: "IAM",
    create: createOwnClient({
      name: "IAM",
      client: iam.iam,
      operations: iam.operations,
      onOutput: omitNewFields,
    }),
  },
  s3: {
    name: "S3",
    create: createOwnClient({
      name: "S3",
      client: s3.s3,
      operations: s3.operations,
    }),
  },
};
