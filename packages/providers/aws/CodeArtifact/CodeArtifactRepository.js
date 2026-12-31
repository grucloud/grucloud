import assert from "node:assert";
import { all, defaultsDeep, first, get, pick, pipe, pluck, tap } from "riocuru";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./CodeArtifactCommon.js";

const toDomain = ({ domainName, name, ...other }) => ({
  domain: domainName,
  repository: name,
  ...other,
});

const buildArn = () =>
  pipe(
    get("arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ domain, repository }) => {
    assert(repository);
    assert(domain);
  }),
  pick(["domain", "repository"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    toDomain,
    omitIfEmpty(["externalConnections", "upstreams"]),
    assignTags({ buildArn: buildArn({ config }), endpoint })
  );

const associateExternalConnection =
  ({ endpoint, live }) =>
  ({ externalConnections, domain, repository, domainOwner }) =>
    pipe(
      tap((params) => {
        assert(endpoint);
        assert(domain);
        assert(repository);
      }),
      () => externalConnections,
      first,
      all({
        externalConnection: get("externalConnectionName"),
        domain,
        repository,
        domainOwner,
      }),

      endpoint().associateExternalConnection
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html
export const CodeArtifactRepository = () => ({
  type: "Repository",
  package: "codeartifact",
  client: "Codeartifact",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["externalConnections"],
  propertiesDefault: {},
  omitProperties: [
    "domainOwner",
    "externalConnections[].packageFormat",
    "externalConnections[].status",
  ],
  inferName: () =>
    pipe(
      get("repository"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("repository"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("repository"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    domain: {
      type: "Domain",
      group: "CodeArtifact",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("domain"),
          tap((domain) => {
            assert(domain);
          })
        ),
    },
    upsteamRepositories: {
      type: "Repository",
      group: "CodeArtifact",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("upstreams"), pluck("repositoryName")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html#describeRepository-property
  getById: {
    method: "describeRepository",
    getField: "repository",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html#listRepositories-property
  getList: {
    method: "listRepositories",
    getParam: "repositories",
    decorate: ({ getById }) => pipe(toDomain, getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html#createRepository-property
  create: {
    method: "createRepository",
    pickCreated: ({ payload }) => pipe(get("repository"), toDomain),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          tap.if(
            get("externalConnections"),
            pipe(associateExternalConnection({ endpoint, live }))
          )
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html#updateRepository-property
  update: {
    method: "updateRepository",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html#deleteRepository-property
  destroy: {
    method: "deleteRepository",
    pickId,
    // The downstream repository has just been deleted
    shouldRetryOnExceptionMessages: ["being used as an upstream repository"],
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { domain },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(domain);
      }),
      () => otherProps,
      defaultsDeep({
        domain: domain.config.domain,
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      })
    )(),
});
