import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, omit, get, eq, or, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { find, when, callProp, defaultsDeep } = rubicoX;
import { createTagger } from "../AwsTagger.js";

const isAuroraEngine = pipe([get("Engine"), callProp("startsWith", "aurora")]);
export { isAuroraEngine };

const isNeptune = pipe([get("Engine"), callProp("startsWith", "neptune")]);
export { isNeptune };

export const assignManageMasterUserPassword = pipe([
  tap((params) => {
    assert(true);
  }),
  when(
    get("MasterUserSecret"),
    pipe([
      defaultsDeep({ ManageMasterUserPassword: true }),
      omit(["MasterUserSecret", "MasterUserPassword"]),
    ])
  ),
]);
export const environmentVariables = [
  { path: "MasterUsername", suffix: "MASTER_USERNAME" },
  { path: "MasterUserPassword", suffix: "MASTER_USER_PASSWORD" },
];

export const omitAllocatedStorage = pipe([
  when(or([isAuroraEngine, isNeptune]), omit(["AllocatedStorage"])),
]);

export const omitDBClusterParameterGroupDefault = pipe([
  when(
    pipe([
      get("DBClusterParameterGroup", ""),
      callProp("startsWith", "default."),
    ]),
    omit(["DBClusterParameterGroup"])
  ),
]);

export const omitUsernamePassword = when(
  isNeptune,
  omit(["MasterUsername", "MasterUserPassword"])
);

// TODO
// When MultiAZ = true, here is the error:
// AutoMinorVersionUpgrade can only be specified for a Multi-AZ DB cluster. You can use CreateDBInstance to set AutoMinorVersionUpgrade for a DB instance in a different type of DB cluster.
// For now, omit omitAutoMinorVersionUpgrade
export const omitAutoMinorVersionUpgrade = pipe([
  when(() => true /*not(get("MultiAZ"))*/, omit(["AutoMinorVersionUpgrade"])),
]);

export const Tagger = createTagger({
  methodTagResource: "addTagsToResource",
  methodUnTagResource: "removeTagsFromResource",
  ResourceArn: "ResourceName",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceName) => ({ ResourceName }),
          endpoint().listTagsForResource,
          get("TagList"),
        ]),
        (error) => []
      ),
    }),
  ]);

export const renameTagList = pipe([
  assign({ Tags: get("TagList") }),
  omit(["TagList"]),
]);

export const findDependenciesSecret =
  ({ secretField, rdsUsernameField }) =>
  ({ lives, config }) =>
  (live) =>
    pipe([
      lives.getByType({
        type: "Secret",
        group: "SecretsManager",
        providerName: config.providerName,
      }),
      find(eq(get(`live.SecretString.${secretField}`), live[rdsUsernameField])),
    ])();
