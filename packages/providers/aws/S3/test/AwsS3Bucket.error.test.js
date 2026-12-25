import { callProp, pipe, prepend } from "riocuru";
import assert from "node:assert";
import { AwsProvider } from "../../AwsProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";

import { randomUUID } from "node:crypto";
import { before, describe } from "node:test";

const types = ["Bucket"];
const bucketPrefix = pipe(
  randomUUID,
  callProp("slice", 0, 8),
  prepend("grucloud-")
)();

describe.skip("AwsS3BucketErrors", function () {
  before(function () {});

  // it("s3Bucket acl error", async function () {
  //   const provider = await AwsProvider({
  //     config: () => ({ projectName: "gru-test" }),
  //   });
  //   const cli = await Cli({
  //     createStack: () => ({
  //       provider,
  //     }),
  //     config,
  //   });
  //   provider.S3.makeBucket({
  //     name: `${bucketPrefix}-acl-accesscontrolpolicy`,
  //     properties: () => ({
  //       AccessControlPolicy: {
  //         Grants: [
  //           {
  //             Grantee: {
  //               Type: "Group",
  //               ID: "uri=http://acs.amazonaws.com/groups/s3/LogDelivery",
  //             },
  //             Permission: "FULL_CONTROL",
  //           },
  //         ],
  //       },
  //     }),
  //   });

  //   const region = provider.config.region;
  //   provider.S3.makeBucket({
  //     name: `${bucketPrefix}-notification-configuration-invalid-topic`,
  //     properties: () => ({
  //       NotificationConfiguration: {
  //         TopicConfigurations: [
  //           {
  //             Events: ["s3:ObjectCreated:*"],
  //             TopicArn: `arn:${config.partition}:sns:${region}:123456789012:s3-notification-topic`,
  //           },
  //         ],
  //       },
  //     }),
  //   });

  //   const s3BucketReplicationDestination = provider.S3.makeBucket({
  //     name: "replication-configuration-destination",
  //     properties: () => ({}),
  //   });

  //   provider.S3.makeBucket({
  //     name: `${bucketPrefix}-replication-configuration-invalid-iam`,
  //     dependencies: { bucket: s3BucketReplicationDestination },

  //     properties: () => ({
  //       ReplicationConfiguration: {
  //         Role: `arn:${config.partition}:iam::1234567890:role/examplerole`,
  //         Rules: [
  //           {
  //             Destination: {
  //               Bucket: `arn:${config.partition}:s3:::${s3BucketReplicationDestination.name}`,
  //             },
  //             Prefix: "",
  //             Status: "Enabled",
  //           },
  //         ],
  //       },
  //     }),
  //   });

  //   {
  //     const result = await cli.planDestroy({
  //       commandOptions: { force: true, types },
  //     });
  //     assert(!result.error);
  //   }

  //   try {
  //     await cli.planApply({
  //       commandOptions: { force: true },
  //     });
  //     assert("should not be here");
  //   } catch (exception) {
  //     assert(exception.error);
  //   }
  // });
});
