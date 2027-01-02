import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { assign, forEach, get, noop, pipe, tap } from "riocuru";
import { AwsClient } from "../AwsClient.js";
import { createCost } from "../AwsCost.js";
import { EC2FlowLogs } from "../EC2/EC2FlowLogs.js";
import { EC2VpcEndpoint } from "../EC2/EC2VpcEndpoint.js";
import { EC2VpcEndpointService } from "../EC2/EC2VpcEndpointService.js";

const config = { region: "us-east-1" };

const refused = (Code) => ({
  Unsuccessful: [
    { ResourceId: "id-1", Error: { Code, Message: "not deleted" } },
  ],
});

const busy = refused("Busy");

// A fake deletion, whose first response may differ from the next ones
const createSend = ({ response, firstResponse = response }) =>
  mock.fn(
    () => Promise.resolve(response),
    () => Promise.resolve(firstResponse),
    { times: 1 }
  );

const destroy = ({ spec, method, send, live }) =>
  AwsClient({ spec, config })(() => ({ [method]: send })).destroy({
    ...spec.destroy,
    ignoreErrorCodes: spec.ignoreErrorCodes,
    configIsDown: { retryCount: 3, retryDelay: 1 },
  })({ name: "my-resource", live, lives: {} });

const assertCalls = (expected) =>
  tap(({ send }) => assert.equal(send.mock.callCount(), expected));

const assertDestroyed = (expected) =>
  pipe(assign({ send: createSend }), tap(destroy), assertCalls(expected));

const assertRejected = (expected) =>
  pipe(
    assign({ send: createSend }),
    tap((params) =>
      assert.rejects(() => destroy(params), {
        name: "Busy",
        message: "id-1: Busy, not deleted",
      })
    ),
    assertCalls(expected)
  );

const testDestroy = (params) =>
  describe(params.spec.type, () => {
    it("is deleted again when refused", () =>
      pipe(
        params,
        assign({ firstResponse: () => busy, response: () => ({}) }),
        assertDestroyed(2)
      ));

    it("reports the reason when always refused", () =>
      pipe(params, assign({ response: () => busy }), assertRejected(3)));

    it("is deleted when it does not exist", () =>
      pipe(
        params,
        assign({ response: pipe(get("notFound"), refused) }),
        assertDestroyed(1)
      ));

    it("is deleted when nothing is refused", () =>
      pipe(
        params,
        assign({ response: () => ({ Unsuccessful: [] }) }),
        assertDestroyed(1)
      ));
  });

const deletions = [
  {
    spec: EC2VpcEndpoint({ compare: noop, cost: createCost() }),
    method: "deleteVpcEndpoints",
    live: { VpcEndpointId: "id-1" },
    notFound: "InvalidVpcEndpointId.NotFound",
  },
  {
    spec: EC2VpcEndpointService({ cost: createCost() }),
    method: "deleteVpcEndpointServiceConfigurations",
    live: { ServiceId: "id-1" },
    notFound: "InvalidVpcEndpointServiceId.NotFound",
  },
  {
    spec: EC2FlowLogs({ compare: noop }),
    method: "deleteFlowLogs",
    live: { FlowLogId: "id-1" },
    notFound: "InvalidFlowLogId.NotFound",
  },
];

describe("destroy refused in Unsuccessful", () => {
  pipe(deletions, forEach(testDestroy));
});
