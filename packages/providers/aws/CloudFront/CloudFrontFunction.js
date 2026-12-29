import assert from "node:assert";
import {
  all,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  first,
  get,
  or,
  pick,
  pipe,
  prepend,
  switchCase,
  tap,
  when,
  split,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

const managedByOther = () =>
  pipe(eq(get("FunctionMetadata.Stage"), "DEVELOPMENT"));

const decorate = ({ endpoint, live }) =>
  pipe(
    assign({
      FunctionCode: ({ FunctionCode }) =>
        pipe(
          tap((params) => {
            assert(FunctionCode);
          }),
          () => Buffer.from(FunctionCode, "base64"),
          callProp("toString")
        )(),
    }),
    defaultsDeep(live)
  );

const filterPayload = pipe(
  tap(({ FunctionCode }) => {
    assert(FunctionCode);
  }),
  assign({
    FunctionCode: ({ FunctionCode }) => Buffer.from(FunctionCode, "utf8"),
    FunctionConfig: pipe(
      get("FunctionConfig"),
      assign({
        Comment: ({ Comment = "" }) => Comment,
      })
    ),
  })
);

const findName = () =>
  pipe(({ Name, FunctionMetadata }) =>
    pipe(
      tap((params) => {
        assert(Name);
      }),
      () => FunctionMetadata,
      get("Stage", "LIVE"),
      switchCase(eq("DEVELOPMENT"), "::DEVELOPMENT", ""),
      prepend(Name)
    )()
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html
export const CloudFrontFunction = ({ compare }) => ({
  type: "Function",
  package: "cloudfront",
  client: "CloudFront",
  ignoreErrorCodes: ["NoSuchFunctionExists"],
  inferName: findName,
  findName,
  findId: () =>
    pipe(
      tap(({ FunctionMetadata }) => {
        assert(FunctionMetadata);
      }),
      get("FunctionMetadata"),
      ({ FunctionARN, Stage }) =>
        pipe(
          () => FunctionARN,
          when(
            eq(() => Stage, "DEVELOPMENT"),
            append("::DEVELOPMENT")
          )
        )(),
      tap((FunctionARN) => {
        assert(FunctionARN);
      })
    ),
  propertiesDefault: {
    FunctionConfig: {
      Comment: "",
    },
  },
  omitProperties: ["ContentType", "ETag", "FunctionMetadata", "Status"],
  //compare: compare,
  //cannotBeDeleted,
  managedByOther,
  getById: {
    method: "getFunction",
    pickId: pipe(
      ({ Name, FunctionMetadata: { Stage } }) => ({ Name, Stage }),
      tap(({ Name, Stage }) => {
        assert(Name);
        assert(Stage);
      })
    ),
    decorate,
  },
  getList: {
    method: "listFunctions",
    getParam: "FunctionList.Items",
    decorate: get("getById"),
  },
  create: {
    filterPayload,
    method: "createFunction",
    pickCreated: ({ payload }) => pipe(get("FunctionSummary")),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          tap((params) => {
            assert(created.ETag);
            assert(payload.Name);
          }),
          () => payload,
          pick(["Name"]),
          defaultsDeep({ IfMatch: created.ETag }),
          endpoint().publishFunction
        )(),
  },
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        tap((params) => {
          assert(live.ETag);
        }),
        () => diff,
        tap.if(
          or(get("liveDiff.updated.FunctionCode")),
          pipe(
            () => payload,
            filterPayload,
            defaultsDeep({ IfMatch: live.ETag }),
            endpoint().updateFunction,

            ({ ETag }) => ({ IfMatch: ETag, Name: payload.Name }),
            endpoint().publishFunction
          )
        )
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#deleteFunction-property
  destroy: {
    method: "deleteFunction",
    pickId: pipe(
      tap(({ Name, ETag }) => {
        assert(Name);
        assert(ETag);
      }),
      all({ Name: get("Name"), IfMatch: get("ETag") }),
      tap(({ Name, IfMatch }) => {
        assert(Name);
        assert(IfMatch);
      })
    ),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: {
      FunctionCode,
      FunctionConfig: { Runtime, Comment },
    },
    config,
  }) =>
    pipe(
      () => name,
      split("::"),
      first,
      (Name) => ({
        Name,
        FunctionCode,
        FunctionConfig: { Runtime, Comment },
      })
    )(),
});
