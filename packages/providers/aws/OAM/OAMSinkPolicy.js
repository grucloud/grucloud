import assert from "node:assert";
import {
  defaultsDeep,
  evolve,
  get,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ SinkIdentifier }) => {
    assert(SinkIdentifier);
  }),
  pick(["SinkIdentifier"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    // No policy: there is nothing to list
    switchCase(
      get("Policy"),
      // AWS returns SinkArn, and expects it as SinkIdentifier
      ({ SinkArn, Policy, ...other }) => ({
        ...other,
        SinkIdentifier: SinkArn,
        Policy: JSON.parse(Policy),
      }),
      undefined
    )
  );

const filterPayload = pipe(evolve({ Policy: JSON.stringify }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html
export const OAMSinkPolicy = () => ({
  type: "SinkPolicy",
  package: "oam",
  client: "OAM",
  propertiesDefault: {},
  omitProperties: ["SinkId", "SinkIdentifier"],
  cannotBeDeleted: () => () => true,
  inferName:
    ({ dependenciesSpec: { sink } }) =>
    ({}) =>
      pipe(
        tap((params) => {
          assert(sink);
        }),
        () => `${sink}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ SinkIdentifier }) =>
      pipe(
        tap((params) => {
          assert(SinkIdentifier);
        }),
        () => SinkIdentifier,
        lives.getById({
          type: "Sink",
          group: "OAM",
          providerName: config.providerName,
        }),
        get("name", SinkIdentifier),
        tap((name) => {
          assert(name);
        })
      )(),
  findId: () =>
    pipe(
      get("SinkIdentifier"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    sink: {
      type: "Sink",
      group: "OAM",
      parent: true,
      dependencyId: () =>
        pipe(
          get("SinkIdentifier"),
          tap((SinkIdentifier) => {
            assert(SinkIdentifier);
          })
        ),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#getSinkPolicy-property
  getById: {
    method: "getSinkPolicy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#getSinkPolicy-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Sink", group: "OAM" },
        pickKey: pipe(
          tap(({ Arn }) => {
            assert(Arn);
          }),
          ({ Arn }) => ({ SinkIdentifier: Arn })
        ),
        method: "getSinkPolicy",
        config,
        decorate,
      },
      client.getListWithParent
    ),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#createSinkPolicy-property
  create: {
    filterPayload,
    method: "putSinkPolicy",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#updateSinkPolicy-property
  update: {
    method: "putSinkPolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, filterPayload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OAM.html#deleteSinkPolicy-property
  // destroy: {
  //   method: "putSinkPolicy",
  //   pickId: pipe([pickId, defaultsDeep({ Policy: "{}" })]),
  // },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { sink },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(sink);
      }),
      () => otherProps,
      defaultsDeep({ SinkIdentifier: getField(sink, "Arn") })
    )(),
});
