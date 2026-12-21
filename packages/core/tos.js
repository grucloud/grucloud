import { keys } from "riocuru";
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
const replacerCredentials = (name, value) => {
  //console.log(name, " = ", value);
  if (exlusionListKeys.includes(name)) {
    return exlusionList[name];
  } else {
    return value;
  }
};

export const tos = (x) => {
  try {
    return JSON.stringify(x, replacerCredentials, 4);
  } catch (error) {
    //console.log("Cannot stringify", error);
    return "Cannot stringify error";
  }
};

export { hiddenCredentials, replacerCredentials };
