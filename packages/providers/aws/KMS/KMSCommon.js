import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, assign, tryCatch, pick, not, eq, and, or, fork } =
  rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find, isEmpty, first, callProp, when, isIn } = rubicoX;
import { retryCall } from "@grucloud/core/Retry.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "KmsKey",
});

import { sortStatements } from "../IAM/IAMCommon.js";
import { configProviderDefault } from "@grucloud/core/Common.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#tagResource-property
export const tagResource =
  ({ endpoint }) =>
  ({ id, live }) =>
    pipe([
      tap((params) => {
        assert(live.KeyId);
      }),
      map(({ Key, Value }) => ({ TagKey: Key, TagValue: Value })),
      (Tags) => ({ KeyId: live.KeyId, Tags }),
      endpoint().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#untagResource-property
export const untagResource =
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live.KeyId);
      }),
      (TagKeys) => ({ KeyId: live.KeyId, TagKeys }),
      endpoint().untagResource,
    ]);

export const ignoreErrorCodes = ["NotFoundException"];

const cannotBeDeleted = () =>
  or([
    isInstanceDown,
    pipe([get("Alias", ""), callProp("startsWith", "alias/aws/")]),
    pipe([get("Description", ""), callProp("startsWith", "Default ")]),
  ]);
export { cannotBeDeleted };

export const managedByOther = () =>
  pipe([
    or([
      //
      not(get("Enabled")),
      cannotBeDeleted(),
    ]),
  ]);

const pickId = pipe([
  pick(["KeyId"]),
  tap(({ KeyId }) => {
    assert(KeyId);
  }),
]);

export { pickId };

export const findId = () =>
  pipe([
    get("Arn"),
    tap((Arn) => {
      assert(Arn);
    }),
  ]);

const findNameInTags = pipe([
  get("Tags"),
  find(eq(get("Key"), configProviderDefault.nameKey)),
  get("Value"),
  tap((params) => {
    assert(true);
  }),
]);
// TODO Description ?
const findNames = [
  findNameInTags,
  get("Alias"),
  //get("Description"),
  get("KeyId"),
];

export const findName = () => (live) =>
  pipe([() => findNames, map((fn) => fn(live)), find(not(isEmpty))])();

const isInstanceUp = and([
  eq(get("KeyState"), "Enabled"),
  eq(get("Enabled"), true),
]);

export { isInstanceUp };

const isInstanceDisabled = and([
  eq(get("KeyState"), "Disabled"),
  eq(get("Enabled"), false),
]);
export { isInstanceDisabled };
//
const isInstanceDown = pipe([
  get("KeyState"),
  isIn(["PendingDeletion", "PendingReplicaDeletion"]),
]);
export { isInstanceDown };

const decorate = ({ endpoint }) =>
  pipe([
    assign({
      Policy: pipe([
        pickId,
        defaultsDeep({ PolicyName: "default" }),
        endpoint().getKeyPolicy,
        get("Policy"),
        JSON.parse,
        sortStatements,
      ]),
    }),
    tryCatch(
      assign({
        Tags: pipe([
          pickId,
          endpoint().listResourceTags,
          get("Tags"),
          map(({ TagKey, TagValue }) => ({ Key: TagKey, Value: TagValue })),
        ]),
      }),
      (error, item) => item
    ),
    tryCatch(
      assign({
        Alias: pipe([
          pickId,
          endpoint().listAliases,
          get("Aliases"),
          first,
          get("AliasName"),
        ]),
      }),
      (error, item) => item
    ),
  ]);

// https://docs.aws.amazon.com/AWSJavaS:criptSDK/latest/AWS/KMS.html#putKeyPolicy-property
const putKeyPolicy = ({ endpoint, payload: { Policy } }) =>
  when(
    () => Policy,
    pipe([
      pickId,
      defaultsDeep({ PolicyName: "default", Policy: JSON.stringify(Policy) }),
      endpoint().putKeyPolicy,
    ])
  );

export { putKeyPolicy };

export const assignTags = assign({
  Tags: pipe([
    get("Tags", []),
    map(({ Key, Value }) => ({ TagKey: Key, TagValue: Value })),
  ]),
});

export const update =
  ({ endpoint, getById, config }) =>
  ({ name, payload, diff, live }) =>
    pipe([
      tap(() => {
        assert(endpoint);
        assert(getById);
        logger.info(`key update: ${name}`);
        //logger.debug(tos({ payload, diff, live }));
      }),
      () => live,
      tap.if(
        isInstanceDown,
        tryCatch(
          pipe([
            pickId,
            endpoint().cancelKeyDeletion,
            tap(({ KeyId }) =>
              retryCall({
                name: `key isInstanceDisabled: ${name} id: ${KeyId}`,
                fn: pipe([() => ({ KeyId }), getById({}), isInstanceDisabled]),
                config,
              })
            ),
          ]),
          (error) =>
            pipe([
              tap(() => {
                // Ignore error
                logger.error(`cancelKeyDeletion: ${JSON.stringify(error)}`);
              }),
            ])()
        )
      ),
      tap.if(
        () => get("liveDiff.updated.Enabled")(diff),
        pipe([
          tap((params) => {
            assert(true);
          }),
          pickId,
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#enableKey-property
          tap(endpoint().enableKey),
          tap(({ KeyId }) =>
            retryCall({
              name: `key isUpById: ${name} id: ${KeyId}`,
              fn: pipe([() => ({ KeyId }), getById({}), isInstanceUp]),
              config,
            })
          ),
        ])
      ),
      tap.if(
        () => eq(get("liveDiff.updated.Enabled"), false)(diff),
        pipe([
          pickId,
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#disableKey-property
          tap(endpoint().disableKey),
          tap(({ KeyId }) =>
            retryCall({
              name: `key isUpById: ${name} id: ${KeyId}`,
              fn: pipe([() => ({ KeyId }), getById({}), isInstanceDisabled]),
              config,
            })
          ),
        ])
      ),
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#updateKeyDescription-property
      tap.if(
        () => get("liveDiff.updated.Description")(diff) != undefined,
        pipe([
          () => ({ KeyId: live.KeyId, Description: payload.Description }),
          tap((params) => {
            assert(true);
          }),
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#disableKey-property
          tap(endpoint().updateKeyDescription),
        ])
      ),
      // Update policy
      tap.if(
        or([
          () => get("liveDiff.updated.Policy")(diff),
          () => get("liveDiff.deleted.Policy")(diff),
        ]),
        pipe([putKeyPolicy({ endpoint, payload })])
      ),
      tap(() => {
        logger.info(`key updated: ${name}`);
      }),
    ])();

export const omitProperties = [
  "AWSAccountId",
  "KeyId",
  "Arn",
  "Alias",
  "CreationDate",
  "DeletionDate",
  "KeyState",
  "CustomerMasterKeySpec",
  "MultiRegionConfiguration",
  "Origin",
];

export const getById = {
  pickId,
  method: "describeKey",
  getField: "KeyMetadata",
  decorate,
};
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#listKeys-property
export const getList = {
  method: "listKeys",
  getParam: "Keys",
  transformListPost: () =>
    pipe([
      callProp("sort", (a, b) =>
        new Date(b.CreationDate) > new Date(a.CreationDate) ? 1 : -1
      ),
    ]),
  decorate: ({ getById }) => pipe([getById]),
};

export const destroy = {
  postDestroy: ({ endpoint }) =>
    pipe([
      fork({
        deleteAlias: when(
          get("Alias"),
          pipe([({ Alias }) => ({ AliasName: Alias }), endpoint().deleteAlias])
        ),
        scheduleKeyDeletion: pipe([
          pickId,
          defaultsDeep({ PendingWindowInDays: 7 }),
          endpoint().scheduleKeyDeletion,
        ]),
      }),
    ]),
  pickId,
  method: "disableKey",
  isInstanceDown,
};
