import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  callProp,
  filter,
  forEach,
  eq,
  get,
  includes,
  pipe,
  pluck,
  tap,
} from "riocuru";
import { createEndpoint } from "../AwsCommon.js";
import { mockAnswer } from "./mockAws.js";
import { fnSpecs } from "../AwsProviderSpec.js";

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const TYPES = [
  ["Account", ["Account::AlternateAccount", "Account::ContactInformation"]],
  ["S3", ["S3::Bucket", "S3::Object"]],
  ["SNS", ["SNS::PlatformApplication", "SNS::Subscription", "SNS::Topic"]],
];

// The other groups are left out when the project does not have their client of the AWS SDK.
describe("without the AWS SDK", () => {
  pipe(
    TYPES,
    forEach(([group, types]) =>
      it(group, () =>
        pipe(
          { region: "us-east-1", includeGroups: [group] },
          fnSpecs,
          filter(eq(get("group"), group)),
          pluck("groupType"),
          callProp("toSorted"),
          equalTo(types)
        )
      )
    )
  );

  pipe(
    [
      ["IAM", "IAM::Role"],
      ["EC2", "EC2::Vpc"],
      ["DynamoDB", "DynamoDB::Table"],
      ["ECS", "ECS::Cluster"],
      ["Lambda", "Lambda::Function"],
    ],
    forEach(([group, type]) =>
      it(group, () =>
        pipe(
          { region: "us-east-1", includeGroups: [group] },
          fnSpecs,
          pluck("groupType"),
          includes(type),
          assert.ok
        )
      )
    )
  );
});

const config = {
  region: "eu-west-2",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const createClient = ({ t, status, body, ...client }) =>
  pipe(
    config,
    tap(() => pipe({ status, body }, mockAnswer(t))),
    createEndpoint(client),
    applyTo()
  );

const NOT_FOUND =
  "<ErrorResponse><Error><Code>NotFound</Code><Message>reason</Message></Error></ErrorResponse>";

const CONTACT = JSON.stringify({
  ContactInformation: { FullName: "Alice" },
  VerificationStatus: "VERIFIED",
});

it("SNS names its errors as the AWS SDK does", (t) =>
  assert.rejects(
    pipe(
      {
        t,
        packageName: "sns",
        entryPoint: "SNS",
        status: 404,
        body: NOT_FOUND,
      },
      createClient,
      ({ getTopicAttributes }) => getTopicAttributes({ TopicArn: "arn" })
    ),
    { name: "NotFoundException", message: "reason" }
  ));

it("Account only gives the fields of the previous client", (t) =>
  pipe(
    { t, packageName: "account", entryPoint: "Account", body: CONTACT },
    createClient,
    ({ getContactInformation }) => getContactInformation({}),
    equalTo({ ContactInformation: { FullName: "Alice" } })
  ));

const SUBNETS = `<DescribeSubnetsResponse><subnetSet><item>
<subnetId>subnet-1</subnetId>
<type>secondary</type>
<blockPublicAccessStates><internetGatewayBlockMode>off</internetGatewayBlockMode></blockPublicAccessStates>
<tagSet/>
</item></subnetSet></DescribeSubnetsResponse>`;

it("EC2 only gives the fields of the previous client", (t) =>
  pipe(
    { t, packageName: "ec2", entryPoint: "EC2", body: SUBNETS },
    createClient,
    ({ describeSubnets }) => describeSubnets({}),
    equalTo({ Subnets: [{ SubnetId: "subnet-1", Tags: [] }] })
  ));

const INSTANCES = `<DescribeInstancesResponse><reservationSet><item><instancesSet><item>
<subnetId>subnet-1</subnetId>
</item></instancesSet></item></reservationSet></DescribeInstancesResponse>`;

// A Subnet of an address is new, not the one of an instance.
it("EC2 keeps a field which is only new elsewhere", (t) =>
  pipe(
    { t, packageName: "ec2", entryPoint: "EC2", body: INSTANCES },
    createClient,
    ({ describeInstances }) => describeInstances({}),
    get("Reservations[0].Instances"),
    equalTo([{ SubnetId: "subnet-1" }])
  ));

const FUNCTION = {
  FunctionName: "my-function",
  ConfigSha256: "new",
  // The names of the variables are the ones of the user.
  Environment: { Variables: { ConfigSha256: "mine", TagsError: "mine" } },
};

const FUNCTION_ANSWER = {
  packageName: "lambda",
  entryPoint: "Lambda",
  body: JSON.stringify(FUNCTION),
};

it("Lambda omits the new fields, not the variables of the user", (t) =>
  pipe(
    { t, ...FUNCTION_ANSWER },
    createClient,
    ({ getFunctionConfiguration }) =>
      getFunctionConfiguration({ FunctionName: "my-function" }),
    equalTo({
      FunctionName: "my-function",
      Environment: FUNCTION.Environment,
    })
  ));

it("ECS gives the name of the error of the AWS SDK", (t) =>
  pipe(
    {
      t,
      packageName: "ecs",
      entryPoint: "ECS",
      status: 400,
      body: '{"__type":"ClusterNotFoundException","message":"reason"}',
    },
    createClient,
    ({ describeServices }) =>
      assert.rejects(describeServices({ services: ["my-service"] }), {
        name: "ClusterNotFoundException",
        message: "reason",
      })
  ));
