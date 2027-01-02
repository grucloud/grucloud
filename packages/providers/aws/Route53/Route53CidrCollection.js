import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  pluck,
  set,
  tap,
  unless,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { updateResourceObject } from "@grucloud/core/updateResourceObject.js";

import { getNewCallerReference } from "../AwsCommon.js";

const pickId = pipe(
  tap(({ Id }) => {
    assert(Id);
  }),
  pick(["Id"])
);

const toCollectionId = ({ Id }) => ({ CollectionId: Id });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listCidrBlocks-property
const decorate =
  ({ endpoint, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(endpoint);
      }),
      () => live,
      assign({
        Locations: pipe(
          toCollectionId,
          endpoint().listCidrLocations,
          get("CidrLocations"),
          map(({ LocationName }) =>
            pipe(
              () => ({ CollectionId: live.Id, LocationName }),
              endpoint().listCidrBlocks,
              get("CidrBlocks"),
              pluck("CidrBlock"),
              (CidrList) => ({ CidrList, LocationName })
            )()
          )
        ),
      })
    )();

const putCidr = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(params);
    }),
    set("Action", "PUT"),
    (Change) => ({ Id: live.Id, Changes: [Change] }),
    endpoint().changeCidrCollection
  );

const updateCidr = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(params);
    })
    // set("Action", "PUT"),
    // (Change) => ({ Id: live.Id, Changes: [Change] }),
    // endpoint().changeCidrCollection,
  );

//
const deleteCidr = ({ endpoint, live }) =>
  pipe(
    set("Action", "DELETE_IF_EXISTS"),
    (Change) => ({ Id: live.Id, Changes: [Change] }),
    endpoint().changeCidrCollection
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html
export const Route53CidrCollection = ({ cost }) => ({
  type: "CidrCollection",
  cost: cost.free,
  package: "route-53",
  client: "Route53",
  propertiesDefault: {},
  propertiesRemovable: ["Locations"],
  omitProperties: ["Id", "Arn", "Version", "CallerReference"],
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
  findId: () =>
    pipe(
      get("Arn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NoSuchCidrCollectionException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listCidrCollections-property
  getById: {
    method: "listCidrCollections",
    pickId,
    decorate: ({ live }) =>
      pipe(get("CidrCollections"), find(eq(get("Id"), live.Id))),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listCidrCollections-property
  getList: {
    method: "listCidrCollections",
    getParam: "CidrCollections",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#createCidrCollection-property
  create: {
    method: "createCidrCollection",
    pickCreated: ({ payload }) => pipe(get("Collection")),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          tap(() => {
            assert(live.Id);
            assert(payload.Locations);
          }),
          () => payload,
          get("Locations"),
          map(set("Action", "PUT")),
          (Changes) => ({ Id: live.Id, Changes }),
          endpoint().changeCidrCollection
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#changeCidrCollection-property
  update:
    ({ endpoint }) =>
    ({ payload, live, diff }) =>
      pipe(
        { payload, live, diff, endpoint },
        updateResourceObject({
          path: "Locations",
          onAdded: putCidr,
          onUpdated: updateCidr,
          onDeleted: deleteCidr,
        })
      ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#deleteCidrCollection-property
  destroy: {
    preDestroy: ({ endpoint, payload }) =>
      tap((live) =>
        pipe(
          tap(() => {
            assert(live.Id);
          }),
          () => live,
          get("Locations"),
          map(set("Action", "DELETE_IF_EXISTS")),
          unless(
            isEmpty,
            pipe(
              (Changes) => ({ Id: live.Id, Changes }),
              endpoint().changeCidrCollection
            )
          )
        )()
      ),
    method: "deleteCidrCollection",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({ CallerReference: getNewCallerReference() })
    )(),
});
