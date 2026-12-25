import { assign, defaultsDeep, get, pick, pipe } from "riocuru";

import { AwsClient } from "../AwsClient.js";
import { createRoute53Domains } from "./Route53DomainCommon.js";

const findName = () => get("DomainName");
const findId = findName;
const pickId = pick(["DomainName"]);

const awsDomainRoute53Domains = ({ config }) => createRoute53Domains()(config);

const awsDomainClient = ({ spec, config, route53Domains }) =>
  AwsClient({ spec, config })(route53Domains);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#getDomain-property
const awsDomainGetById = ({ client }) =>
  client.getById({
    pickId,
    method: "getDomainDetail",
    ignoreErrorCodes: ["NoSuchDomain"],
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listDomains-property
const awsDomainGetList = ({ client, getById }) =>
  client.getList({
    method: "listDomains",
    getParam: "Domains",
    decorate: () => pipe(getById({})),
  });

const awsDomainGetByName = ({ getById }) =>
  pipe(({ name }) => ({ DomainName: name }), getById({}));

const awsDomainConfigDefault = ({ name, properties }) =>
  pipe(
    properties,
    defaultsDeep({
      DomainName: name,
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const AwsDomain = ({ spec, config }) =>
  pipe(
    { spec, config, configDefault: awsDomainConfigDefault },
    assign({
      route53Domains: awsDomainRoute53Domains,
    }),
    assign({
      client: awsDomainClient,
    }),
    assign({
      getById: awsDomainGetById,
    }),
    assign({
      getList: awsDomainGetList,
      getByName: awsDomainGetByName,
    }),
    ({ spec, configDefault, getByName, getById, getList }) => ({
      spec,
      configDefault,
      findId,
      getByName,
      getById,
      cannotBeDeleted: () => () => true,
      managedByOther: () => () => true,
      findName,
      getList,
    })
  );
