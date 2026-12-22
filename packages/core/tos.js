import { get, isIn, keys, pipe, switchCase, tryCatch } from "riocuru";
const hiddenCredentials = "****************";

const exlusionList = {
  // aws
  AccountId: hiddenCredentials,
  AWSAccessKeyId: hiddenCredentials,
  AWSSecretKey: hiddenCredentials,
  // gcp
  accessToken: hiddenCredentials,
  // az
  //tenantId: hiddenCredentials,
  subscriptionId: hiddenCredentials,
  appId: hiddenCredentials,
  password: hiddenCredentials,
  adminPassword: hiddenCredentials,
  MasterUserPassword: hiddenCredentials,
};

const exlusionListKeys = keys(exlusionList);

// eslint-disable-next-line riocuru/no-multiple-params
const replacerCredentials = (name, value) =>
  pipe(
    name,
    switchCase(
      isIn(exlusionListKeys),
      (key) => pipe(exlusionList, get([key])),
      () => value
    )
  );

export const tos = tryCatch(
  (x) => JSON.stringify(x, replacerCredentials, 4),
  () => "Cannot stringify error"
);

export { hiddenCredentials, replacerCredentials };
