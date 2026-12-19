import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { AwsClient } from "../AwsClient.js";
import { createRoute53Domains } from "./Route53DomainCommon.js";

const findName = () => get("DomainName");
const findId = findName;
const pickId = pick(["DomainName"]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const AwsDomain = ({ spec, config }) => {
  const route53Domains = createRoute53Domains()(config);
  const client = AwsClient({ spec, config })(route53Domains);

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#getDomain-property
  const getById = client.getById({
    pickId,
    method: "getDomainDetail",
    ignoreErrorCodes: ["NoSuchDomain"],
  });

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listDomains-property
  const getList = client.getList({
    method: "listDomains",
    getParam: "Domains",
    decorate: () => pipe([getById({})]),
  });

  const getByName = pipe([({ name }) => ({ DomainName: name }), getById({})]);

  const configDefault = async ({ name, properties }) =>
    defaultsDeep({
      DomainName: name,
    })(properties);

  return {
    spec,
    configDefault,
    findId,
    getByName,
    getById,
    cannotBeDeleted: () => () => true,
    managedByOther: () => () => true,
    findName,
    getList,
  };
};
