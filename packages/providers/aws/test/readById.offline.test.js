import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, get, identity, pipe } from "riocuru";
import { AmplifyDomainAssociation } from "../Amplify/AmplifyDomainAssociation.js";
import { AuditManagerAssessmentFrameworkShare } from "../AuditManager/AuditManagerAssessmentFrameworkShare.js";
import { AwsClient } from "../AwsClient.js";
import { createCost } from "../AwsCost.js";
import { DetectiveMember } from "../Detective/DetectiveMember.js";
import { DetectiveOrganizationAdminAccount } from "../Detective/DetectiveOrganizationAdminAccount.js";
import { FSxDataRepositoryAssociation } from "../FSx/FSxDataRepositoryAssociation.js";
import { LakeFormationResourceLFTags } from "../LakeFormation/LakeFormationResourceLFTags.js";
import { LexModelsV2BotAlias } from "../LexModelsV2/LexModelsV2BotAlias.js";
import { QuickSightTemplate } from "../QuickSight/QuickSightTemplate.js";
import { QuickSightTemplateAlias } from "../QuickSight/QuickSightTemplateAlias.js";
import { SageMakerWorkforce } from "../SageMaker/SageMakerWorkforce.js";
import { SageMakerWorkteam } from "../SageMaker/SageMakerWorkteam.js";
import { SSMIncidentsReplicationSet } from "../SSMIncidents/SSMIncidentsReplicationSet.js";

const config = {
  region: "us-east-1",
  providerName: "aws",
  accountId: () => "123456789012",
};

const createClient = ({ spec, operations }) =>
  AwsClient({ spec, config })(() => operations);

const answer = (output) => () => Promise.resolve(output);

const createReader = ({ spec, output }) =>
  createClient({
    spec,
    operations: {
      [spec.getById.method]: answer(output),
      listTags: answer({ Tags: [] }),
      listTagsForResource: answer({ tags: {} }),
    },
  }).getById(spec.getById)({});

const readById = pipe(
  all({
    live: get("live"),
    output: get("output"),
    spec: ({ createSpec }) => createSpec({ cost: createCost() }),
  }),
  all({ live: get("live"), read: createReader }),
  ({ live, read }) => read(live)
);

const assertIncludes = (expected) => (actual) =>
  assert.partialDeepStrictEqual({ ...actual }, expected);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const assertRead = ({ expected, ...params }) =>
  pipe(params, readById, assertIncludes(expected));

const LF_RESOURCE = { Database: { Name: "db" } };

const RESOURCES = [
  {
    createSpec: AuditManagerAssessmentFrameworkShare,
    live: { requestId: "2" },
    output: { assessmentFrameworkShareRequests: [{ id: "1" }, { id: "2" }] },
    expected: { requestId: "2" },
  },
  {
    createSpec: DetectiveMember,
    live: { AccountId: "1", GraphArn: "arn" },
    output: { MemberDetails: [{ AccountId: "1", Status: "ENABLED" }] },
    expected: { Status: "ENABLED" },
  },
  {
    // The GraphArn is not known when it is created
    createSpec: DetectiveOrganizationAdminAccount,
    live: { AccountId: "1" },
    output: { Administrators: [{ AccountId: "1", GraphArn: "arn" }] },
    expected: { GraphArn: "arn" },
  },
  {
    createSpec: FSxDataRepositoryAssociation,
    live: { AssociationId: "dra-1" },
    output: { Associations: [{ AssociationId: "dra-1" }] },
    expected: { AssociationId: "dra-1" },
  },
  {
    createSpec: LakeFormationResourceLFTags,
    live: { Resource: LF_RESOURCE },
    output: { LFTagOnDatabase: [{ TagKey: "env", TagValues: ["dev"] }] },
    expected: {
      Resource: LF_RESOURCE,
      LFTags: [{ TagKey: "env", TagValues: ["dev"] }],
    },
  },
  {
    createSpec: LexModelsV2BotAlias,
    live: { botId: "b", botAliasId: "a" },
    output: { botAliasId: "a", botAliasName: "prod" },
    expected: { botAliasName: "prod" },
  },
  {
    createSpec: QuickSightTemplateAlias,
    live: { AwsAccountId: "123456789012", TemplateId: "t", AliasName: "v1" },
    output: { TemplateAlias: { AliasName: "v1" } },
    expected: { AliasName: "v1", TemplateId: "t" },
  },
  {
    createSpec: SageMakerWorkforce,
    live: { WorkforceName: "private" },
    output: { Workforce: { WorkforceName: "private", WorkforceArn: "arn" } },
    expected: { WorkforceArn: "arn" },
  },
  {
    // AWS gives the ARN of the workforce, and not its name
    createSpec: SageMakerWorkteam,
    live: { WorkteamName: "team" },
    output: {
      Workteam: {
        WorkteamName: "team",
        WorkteamArn: "arn",
        WorkforceArn: "arn:aws:sagemaker:us-east-1:1:workforce/private",
      },
    },
    expected: { WorkteamArn: "arn", WorkforceName: "private" },
  },
  {
    createSpec: SSMIncidentsReplicationSet,
    live: { arn: "arn" },
    output: { replicationSet: { arn: "arn", regionMap: { "us-east-1": {} } } },
    expected: { regionMap: { "us-east-1": {} } },
  },
];

const TEMPLATE_SPEC = QuickSightTemplate({ cost: createCost() });

const TEMPLATE_OPERATIONS = {
  listTemplates: answer({ TemplateSummaryList: [{ TemplateId: "t" }] }),
  describeTemplate: answer({ Template: { TemplateId: "t", Name: "n" } }),
  listTagsForResource: answer({ Tags: [] }),
};

const DOMAIN_OPERATIONS = {
  listDomainAssociations: answer({
    domainAssociations: [{ domainName: "example.com" }],
  }),
};

const listTemplates = pipe(
  all({ spec: () => TEMPLATE_SPEC, operations: identity }),
  all({ spec: get("spec"), client: createClient }),
  ({ spec, client }) => ({
    client,
    options: { ...spec.getList, getById: client.getById(spec.getById) },
  }),
  ({ client, options }) => client.getList(options)({})
);

const lives = {
  getByType: () => () => [{ live: { appId: "1", name: "my-app" } }],
};

const listDomains = (operations) =>
  pipe(
    { spec: {}, operations },
    createClient,
    (client) => AmplifyDomainAssociation().getList({ client, config }),
    (getList) => getList({ config, lives })
  );

describe("the resources read by id", () => {
  RESOURCES.forEach((resource) =>
    it(resource.createSpec({ cost: createCost() }).type, () =>
      assertRead(resource)
    )
  );

  it("does not find the LF-tags of a database which has none", () =>
    pipe(
      {
        createSpec: LakeFormationResourceLFTags,
        live: { Resource: LF_RESOURCE },
        output: { LFTagOnDatabase: [] },
      },
      readById,
      (live) => assert.deepEqual(live ?? [], [])
    ));

  it("lists the whole QuickSight templates", () =>
    pipe(
      TEMPLATE_OPERATIONS,
      listTemplates,
      ([template]) => template.Name,
      assertEqual("n")
    ));

  it("lists the Amplify domains with the name of their app", () =>
    pipe(
      DOMAIN_OPERATIONS,
      listDomains,
      ([live]) => AmplifyDomainAssociation().findName({})(live),
      assertEqual("my-app::example.com")
    ));
});
