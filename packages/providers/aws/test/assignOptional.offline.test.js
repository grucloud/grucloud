import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, assign, forEach, get, has, map, objOf, pipe } from "riocuru";

import { assignOptional } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { CloudTrailChannel } from "../CloudTrail/CloudTrailChannel.js";
import { GlacierVault } from "../Glacier/GlacierVault.js";
import { ImagebuilderComponent } from "../Imagebuilder/ImagebuilderComponent.js";
import { ImagebuilderContainerRecipe } from "../Imagebuilder/ImagebuilderContainerRecipe.js";
import { ImagebuilderImage } from "../Imagebuilder/ImagebuilderImage.js";
import { ImagebuilderImageRecipe } from "../Imagebuilder/ImagebuilderImageRecipe.js";
import { S3ControlAccessPoint } from "../S3Control/S3ControlAccessPoint.js";

const config = { region: "us-east-1" };

const cost = createCost();

const TEXT = '{"Version":"2012-10-17","Statement":[]}';

const ARN = "arn:aws:service:us-east-1:123456789012:my-resource";

const BUILDER_LIVE = { arn: ARN };

const toBuilder = ({ createResource, method }) => ({
  createResource,
  method,
  live: BUILDER_LIVE,
  answer: { policy: TEXT },
  invalid: { policy: "{" },
  field: "policy",
  notFoundCode: "ResourceNotFoundException",
});

const BUILDERS = pipe(
  [
    { createResource: ImagebuilderComponent, method: "getComponentPolicy" },
    {
      createResource: ImagebuilderContainerRecipe,
      method: "getContainerRecipePolicy",
    },
    { createResource: ImagebuilderImage, method: "getImagePolicy" },
    { createResource: ImagebuilderImageRecipe, method: "getImageRecipePolicy" },
  ],
  map(toBuilder)
);

// field: where the resource keeps what the method reads
const RESOURCES = [
  ...BUILDERS,
  {
    createResource: GlacierVault,
    method: "getVaultAccessPolicy",
    live: { VaultName: "my-vault" },
    answer: { policy: { Policy: TEXT } },
    invalid: { policy: { Policy: "{" } },
    field: "policy",
    notFoundCode: "ResourceNotFoundException",
  },
  {
    createResource: GlacierVault,
    method: "getVaultNotifications",
    live: { VaultName: "my-vault" },
    answer: { vaultNotificationConfig: { SNSTopic: "topic" } },
    invalid: { vaultNotificationConfig: { Events: 1 } },
    field: "vaultNotificationConfig",
    notFoundCode: "ResourceNotFoundException",
  },
  {
    createResource: S3ControlAccessPoint,
    method: "getAccessPointPolicy",
    live: { Name: "my-access-point", AccessPointArn: ARN },
    answer: { Policy: TEXT },
    invalid: { Policy: "{" },
    field: "Policy",
    notFoundCode: "NoSuchAccessPointPolicy",
  },
  {
    createResource: CloudTrailChannel,
    method: "getResourcePolicy",
    live: { ChannelArn: ARN },
    answer: { ResourcePolicy: TEXT },
    invalid: { ResourcePolicy: "{" },
    field: "ResourcePolicy",
    notFoundCode: "ResourcePolicyNotFoundException",
  },
];

const answerNothing = () => ({});

const DEFAULT_ENDPOINT = {
  listTagsForVault: answerNothing,
  getVaultNotifications: answerNothing,
  getVaultAccessPolicy: answerNothing,
  listTagsForResource: answerNothing,
};

const failWith = (name) => () =>
  Promise.reject(Object.assign(new Error(name), { name }));

const toEndpoint = ({ method, respond }) => ({
  ...DEFAULT_ENDPOINT,
  [method]: respond,
});

const toDecorate = ({ createResource, endpoint }) =>
  createResource({ cost }).getById.decorate({
    endpoint: () => endpoint,
    config,
  });

// Reads the resource when AWS answers with "respond"
const readResource = pipe(
  assign({ endpoint: toEndpoint }),
  all({ decorate: toDecorate, live: get("live") }),
  ({ decorate, live }) => decorate(live)
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const checkField = ({ field, live, hasField, ...resource }) =>
  pipe(
    { ...resource, live },
    readResource,
    all({ hasField: has(field), hasResource: Boolean }),
    assertEqual({ hasField, hasResource: true })
  );

const testResource = (resource) =>
  describe(`${resource.createResource.name} ${resource.method}`, () => {
    it("is read", () =>
      checkField({
        ...resource,
        respond: () => resource.answer,
        hasField: true,
      }));

    it("may be empty", () =>
      checkField({ ...resource, respond: answerNothing, hasField: false }));

    it("may not exist", () =>
      checkField({
        ...resource,
        respond: failWith(resource.notFoundCode),
        hasField: false,
      }));

    it("may not be allowed", () =>
      checkField({
        ...resource,
        respond: failWith("AccessDeniedException"),
        hasField: false,
      }));

    it("must be valid", () =>
      assert.rejects(
        pipe(
          () => Promise.resolve(resource.invalid),
          (answer) => ({ ...resource, respond: () => answer }),
          readResource
        )
      ));
  });

pipe(RESOURCES, forEach(testResource));

const readPolicy = ({ respond, logError }) =>
  pipe(
    { arn: ARN },
    assignOptional({
      title: "my policy",
      method: respond,
      field: "policy",
      notFoundCode: "ResourceNotFoundException",
      toFields: objOf("policy"),
      logError: () => logError,
    })
  );

const countErrors = pipe(
  assign({ logError: ({ t }) => t.mock.fn() }),
  assign({ live: readPolicy }),
  ({ live, logError }) => ({ live, logged: logError.mock.callCount() })
);

const testErrors = ({ code, logged }) =>
  pipe(
    (t) => ({ t, respond: failWith(code) }),
    countErrors,
    assertEqual({ live: { arn: ARN }, logged })
  );

describe("assignOptional", () => {
  it(
    "does not log a missing policy",
    testErrors({ code: "ResourceNotFoundException", logged: 0 })
  );

  it(
    "logs the other errors",
    testErrors({ code: "AccessDeniedException", logged: 1 })
  );
});
