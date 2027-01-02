import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap, when } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./CodeCommitCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ repositoryName }) => {
    assert(repositoryName);
  }),
  pick(["repositoryName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(assignTags({ buildArn: buildArn(), endpoint }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html
export const CodeCommitRepository = () => ({
  type: "Repository",
  package: "codecommit",
  client: "CodeCommit",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["defaultBranch"],
  propertiesDefault: {},
  omitProperties: ["kmsKeyId"],
  inferName: () =>
    pipe(
      get("repositoryName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("repositoryName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("repositoryName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["RepositoryDoesNotExistException"],
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      // Without a key, AWS uses its own: alias/aws/codecommit
      excludeDefaultDependencies: true,
      dependencyId: () => get("kmsKeyId"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#getRepository-property
  getById: {
    method: "getRepository",
    getField: "repositoryMetadata",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#listRepositories-property
  getList: {
    method: "listRepositories",
    getParam: "repositories",
    decorate: get("getById"),
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#createRepository-property
  create: {
    method: "createRepository",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#updateRepository-property
  //   update: {
  //     method: "updateRepository",
  //     filterParams: ({ payload, diff, live }) =>
  //       pipe([() => payload, defaultsDeep(pickId(live))])(),
  //   },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#deleteRepository-property
  destroy: {
    method: "deleteRepository",
    pickId,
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
    dependencies: { kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
      when(() => kmsKey, defaultsDeep({ kmsKeyId: getField(kmsKey, "Arn") }))
    )(),
});
