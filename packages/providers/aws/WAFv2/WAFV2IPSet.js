import assert from "node:assert";
import {
  defaultsDeep,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./WAFV2Common.js";
import { listAll } from "../paging.js";

const buildArn = () =>
  pipe(
    get("ARN"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () =>
  pipe(
    get("ARN"),
    tap((id) => {
      assert(id);
    })
  );

const pickId = pipe(
  tap(({ Id, LockToken, Name, Scope }) => {
    assert(Id);
    //assert(LockToken);
    assert(Name);
    assert(Scope);
  }),
  pick(["Id", "LockToken", "Name", "Scope"])
);

const decorate = ({ endpoint, config, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(live.LockToken);
      assert(live.Scope);
    }),
    assignTags({ endpoint, findId }),
    defaultsDeep({ LockToken: live.LockToken, Scope: live.Scope })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html
export const WAFV2IPSet = ({ cost }) => ({
  type: "IPSet",
  cost: cost.free,
  package: "wafv2",
  client: "WAFV2",
  propertiesDefault: {},
  omitProperties: ["LockToken"],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId,
  ignoreErrorCodes: ["WAFNonexistentItemException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#getIPSet-property
  getById: {
    method: "getIPSet",
    getField: "IPSet",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#listIPSets-property
  getList: ({ endpoint, getById }) =>
    pipe(
      () => ["CLOUDFRONT", "REGIONAL"],
      flatMap((Scope) =>
        tryCatch(
          pipe(
            () => ({ Scope }),
            listAll({
              list: endpoint().listIPSets,
              getParam: "IPSets",
              paging: [["NextMarker", "NextMarker"]],
            }),
            map(pipe(defaultsDeep({ Scope }), getById({})))
          ),
          (error) =>
            pipe(
              tap((params) => {
                assert(error);
              }),
              () => undefined
            )()
        )()
      ),

      filterOut(isEmpty)
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#createIPSet-property
  create: {
    method: "createIPSet",
    pickCreated: ({ payload }) => pipe(get("Summary"), defaultsDeep(payload)),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#updateIPSet-property
  update: {
    method: "updateIPSet",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#deleteIPSet-property
  destroy: {
    method: "deleteIPSet",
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
