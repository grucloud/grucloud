import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, omit, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";

import { getNewCallerReference } from "../AwsCommon.js";

const decorate = ({ endpoint, live }) =>
  pipe([
    tap((params) => {
      assert(live);
      assert(live.Id);
    }),
    defaultsDeep({ Id: live.Id }),
    omitIfEmpty(["PublicKeyConfig.Comment"]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html
export const CloudFrontPublicKey = ({ compare }) => ({
  type: "PublicKey",
  package: "cloudfront",
  client: "CloudFront",
  inferName: () =>
    pipe([
      get("PublicKeyConfig.Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findName: () =>
    pipe([
      get("PublicKeyConfig.Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("Id"),
      tap((Id) => {
        assert(Id);
      }),
    ]),
  ignoreErrorCodes: ["NoSuchPublicKey", "InvalidIfMatchVersion"],
  omitProperties: [
    "Id",
    "Type",
    "ETag",
    "LastModifiedTime",
    "PublicKeyConfig.CallerReference",
  ],
  compare: compare({}),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#getPublicKey-property
  getById: {
    method: "getPublicKeyConfig",
    decorate,
    pickId: pipe([
      tap(({ Id }) => {
        assert(Id);
      }),
      pick(["Id"]),
    ]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#listPublicKeys-property
  getList: {
    method: "listPublicKeys",
    getParam: "PublicKeyList.Items",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#createPublicKey-property
  create: {
    method: "createPublicKey",
    pickCreated: ({ payload }) => pipe([get("PublicKey")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#updatePublicKey-property
  update: {
    method: "updatePublicKey",
    filterParams: ({ payload, live }) =>
      pipe([
        () => payload,
        //TODO
        //omit(["PublicKeyConfig.Name"]),
        defaultsDeep({ Id: live.Id, IfMatch: live.ETag }),
        tap((params) => {
          assert(true);
        }),
      ])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#deletePublicKey-property
  destroy: {
    method: "deletePublicKey",
    pickId: pipe([
      tap(({ Id, ETag }) => {
        assert(Id);
        assert(ETag);
      }),
      ({ Id, ETag }) => ({ Id, IfMatch: ETag }),
    ]),
  },
  getByName: getByNameCore,
  configDefault: ({ name, namespace, properties }) =>
    pipe([
      () => properties,
      defaultsDeep({
        PublicKeyConfig: { CallerReference: getNewCallerReference() },
      }),
    ])(),
});
