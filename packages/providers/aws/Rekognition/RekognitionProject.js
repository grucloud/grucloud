import assert from "node:assert";
import { get, identity, isIn, pick, pipe, tap, defaultsDeep } from "riocuru";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { Tagger, assignTags } from "./RekognitionCommon.js";

const buildArn = () => get("ProjectArn");

const pickId = pipe(
  tap(({ ProjectArn }) => {
    assert(ProjectArn);
  }),
  pick(["ProjectArn"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html
export const RekognitionProject = () => ({
  type: "Project",
  package: "rekognition",
  client: "Rekognition",
  propertiesDefault: {},
  inferName: () =>
    pipe(
      get("ProjectName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("ProjectName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("ProjectArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException", "InvalidParameterException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html#describeProjects-property
  getById: {
    method: "describeProjects",
    getField: "ProjectDescriptions",
    pickId: pipe(
      tap(({ ProjectName }) => {
        assert(ProjectName);
      }),
      ({ ProjectName }) => ({ ProjectNames: [ProjectName] })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html#describeProjects-property
  getList: {
    method: "describeProjects",
    getParam: "ProjectDescriptions",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html#createProject-property
  create: {
    method: "createProject",
    pickCreated: ({ payload }) => pipe(identity),
    isInstanceUp: pipe(get("Status"), isIn(["CREATED"])),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html#updateProject-property
  // No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rekognition.html#deleteProject-property
  destroy: {
    method: "deleteProject",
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
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
