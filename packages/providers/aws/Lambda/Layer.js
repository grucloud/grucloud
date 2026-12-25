import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  get,
  omit,
  pick,
  pipe,
  size,
  tap,
  tryCatch,
  when,
} from "riocuru";

import path from "node:path";

import { getByNameCore } from "@grucloud/core/Common.js";

import { compareAws, throwIfNotAwsError } from "../AwsCommon.js";
import { sortStatements } from "../IAM/IAMCommon.js";
import { fetchZip, createZipBuffer, computeHash256, openZip } from "../zip.js";

const pickId = pick(["LayerName"]);

const decorate = ({ endpoint }) =>
  assign({
    Content: ({ LayerVersionArn }) =>
      pipe(
        tap((params) => {
          assert(LayerVersionArn);
        }),
        () => ({ Arn: LayerVersionArn }),
        endpoint().getLayerVersionByArn,
        get("Content"),
        when(
          get("Location"),
          assign({
            Data: pipe(get("Location"), fetchZip()),
          })
        )
      )(),
    Policy: tryCatch(
      pipe(
        tap(({ LayerName, Version }) => {
          assert(LayerName);
          assert(Version);
        }),
        all({ LayerName: get("LayerName"), VersionNumber: get("Version") }),
        endpoint().getLayerVersionPolicy,
        get("Policy"),
        sortStatements
      ),
      throwIfNotAwsError("ResourceNotFoundException")
    ),
  });

//CloudWatch Synthetics
const managedByOther = ({ lives, config }) =>
  pipe(get("LayerName"), callProp("startsWith", "cwsyn"));

export const LambdaLayer = () => ({
  type: "Layer",
  package: "lambda",
  client: "Lambda",
  propertiesDefault: {},
  omitProperties: [],
  managedByOther,
  inferName: () =>
    pipe(
      get("LayerName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("LayerName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("LayerVersionArn"),
      tap((id) => {
        assert(id);
      })
    ),
  compare: compareLayer,
  displayResource: () =>
    pipe(
      //TODO check
      omit(["Content.Data", "Content.ZipFile"])
    ),
  filterLive:
    ({ resource, programOptions }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(resource.name);
          assert(live.Content.Data);
        }),
        () => live,
        pick(["LayerName", "Description", "CompatibleRuntimes", "LicenseInfo"]),
        tap(
          pipe(
            all({
              zip: pipe(
                () => Buffer.from(live.Content.Data, "base64"),
                openZip
              ),
              targetPath: () =>
                path.resolve(programOptions.workingDirectory, resource.name),
            }),
            ({ zip, targetPath }) => zip.extractAllTo(targetPath)
          )
        )
      )(),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#listLayerVersions-property
  getById: {
    pickId,
    method: "listLayerVersions",
    getField: "LayerVersions",
    ignoreErrorCodes: ["NotFoundException"],
    decorate: ({ live: { LayerName }, endpoint }) =>
      pipe(defaultsDeep({ LayerName }), decorate({ endpoint })),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#listLayers-property
  getList: {
    method: "listLayers",
    getParam: "Layers",
    decorate: ({ endpoint }) =>
      pipe(
        ({ LatestMatchingVersion, ...other }) => ({
          ...LatestMatchingVersion,
          ...other,
        }),
        decorate({ endpoint })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#publishLayerVersion-property
  create: {
    filterPayload: (payload) => pipe(() => payload)(),
    method: "publishLayerVersion",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#updateLayer-property
  update: {
    pickId,
    method: "publishLayerVersion",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#deleteLayer-property
  destroy: {
    pickId: all({ VersionNumber: get("Version"), LayerName: get("LayerName") }),
    method: "deleteLayerVersion",
  },
  getByName: getByNameCore,
  // tagger: ({ config }) =>
  //   Tagger({
  //     buildArn: buildArn({ config }),
  //   }),
  configDefault: ({
    name,
    properties: { Tags, ...otherProps },
    namespace,
    programOptions,
    config,
  }) =>
    pipe(
      all({
        localPath: () => path.resolve(programOptions.workingDirectory, name),
      }),
      createZipBuffer,
      (ZipFile) =>
        pipe(
          tap((params) => {
            assert(ZipFile);
          }),
          () => otherProps,
          defaultsDeep({
            LayerName: name,
            Content: { ZipFile },
          })
        )()
    )(),
});

const compareLayer = pipe(
  compareAws({})({
    filterTarget: () =>
      pipe(
        assign({
          Content: pipe(
            get("Content"),
            assign({
              CodeSha256: pipe(get("ZipFile"), computeHash256),
              CodeSize: pipe(get("ZipFile"), size),
            })
          ),
        }),
        pick([
          //"Content.CodeSha256", TODO aws returns a wrong CodeSha256
          "Content.CodeSize",
          "Description",
          "CompatibleRuntimes",
        ])
      ),
    filterLive: () =>
      pipe(
        pick([
          "CompatibleRuntimes",
          "Description",
          // "Content.CodeSha256",  TODO aws returns a wrong CodeSha256
          "Content.CodeSize",
        ])
      ),
  })
);
