import assert from "node:assert";
import { all, defaultsDeep, get, pick, pipe, tap } from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live);
      assert(live.Id);
    }),
    defaultsDeep({ Id: live.Id })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html
export const CloudFrontOriginAccessControl = ({ compare, cost }) => ({
  type: "OriginAccessControl",
  cost: cost.free,
  package: "cloudfront",
  client: "CloudFront",
  inferName: () =>
    pipe(
      get("OriginAccessControlConfig.Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findName: () =>
    pipe(
      get("OriginAccessControlConfig.Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("Id"),
      tap((Id) => {
        assert(Id);
      })
    ),
  ignoreErrorCodes: ["NoSuchOriginAccessControl", "InvalidIfMatchVersion"],
  omitProperties: ["Id", "LastModifiedTime"],
  compare: compare({}),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#getOriginAccessControlConfig-property
  getById: {
    method: "getOriginAccessControlConfig",
    decorate,
    pickId: pipe(
      tap(({ Id }) => {
        assert(Id);
      }),
      pick(["Id"])
    ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#listOriginAccessControls-property
  getList: {
    method: "listOriginAccessControls",
    getParam: "OriginAccessControlList.Items",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#createOriginAccessControl-property
  create: {
    method: "createOriginAccessControl",
    pickCreated: ({ payload }) => pipe(get("OriginAccessControl")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#updateCloudFrontOriginAccessControl-property
  update: {
    method: "updateOriginAccessControl",
    filterParams: ({ payload, live }) =>
      pipe(
        () => payload,
        tap(() => {
          assert(live.Id);
          assert(live.ETag);
        }),
        defaultsDeep({ Id: live.Id, IfMatch: live.ETag })
      )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#deleteOriginAccessControl-property
  destroy: {
    method: "deleteOriginAccessControl",
    pickId: pipe(
      tap(({ Id, ETag }) => {
        assert(Id);
        assert(ETag);
      }),
      all({ Id: get("Id"), IfMatch: get("ETag") })
    ),
  },
  getByName: getByNameCore,
  configDefault: ({ name, namespace, properties }) => pipe(() => properties)(),
});
