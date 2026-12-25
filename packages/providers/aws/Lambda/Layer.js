import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filterOut,
  get,
  map,
  omit,
  pick,
  pipe,
  pluck,
  size,
  switchCase,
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

// Listing the layers no longer returns the description.
const getVersion = ({ endpoint }) =>
  pipe(
    tap(({ LayerVersionArn }) => {
      assert(LayerVersionArn);
    }),
    all({ Arn: get("LayerVersionArn") }),
    endpoint().getLayerVersionByArn,
    pick(["Content", "Description", "LicenseInfo"]),
    when(
      get("Content.Location"),
      assign({
        Content: pipe(
          get("Content"),
          assign({ Data: pipe(get("Location"), fetchZip()) })
        ),
      })
    )
  );

const mergeVersion =
  ({ endpoint }) =>
  (live) =>
    pipe(live, getVersion({ endpoint }), defaultsDeep(live));

const decorate = ({ endpoint }) =>
  pipe(
    mergeVersion({ endpoint }),
    assign({
      Policy: tryCatch(
        pipe(
          tap(({ LayerName, Version }) => {
            assert(LayerName);
            assert(Version);
          }),
          all({ LayerName: get("LayerName"), VersionNumber: get("Version") }),
          endpoint().getLayerVersionPolicy,
          get("Policy"),
          JSON.parse,
          sortStatements
        ),
        throwIfNotAwsError("ResourceNotFoundException")
      ),
    })
  );

const listVersions = ({ endpoint, LayerName, Marker }) =>
  pipe(
    { LayerName, Marker },
    endpoint().listLayerVersions,
    assign({
      nextVersions: switchCase(
        get("NextMarker"),
        pipe(
          all({
            endpoint: () => endpoint,
            LayerName: () => LayerName,
            Marker: get("NextMarker"),
          }),
          listVersions
        ),
        () => []
      ),
    }),
    ({ LayerVersions, nextVersions }) => [...LayerVersions, ...nextVersions]
  );

// Each update publishes a version, and the layer exists until all are deleted.
const deletePreviousVersions = ({ endpoint }) =>
  tap(({ LayerName, Version }) =>
    pipe(
      { endpoint, LayerName },
      listVersions,
      pluck("Version"),
      filterOut(eq(Version)),
      map.series((VersionNumber) =>
        endpoint().deleteLayerVersion({ LayerName, VersionNumber })
      )
    )
  );

//CloudWatch Synthetics
const managedByOther = ({ lives, config }) =>
  pipe(get("LayerName"), callProp("startsWith", "cwsyn"));

export const LambdaLayer = () => ({
  type: "Layer",
  package: "lambda",
  client: "Lambda",
  propertiesDefault: { Description: "" },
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
    preDestroy: deletePreviousVersions,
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
