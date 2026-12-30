import assert from "node:assert/strict";
import { test } from "node:test";
import { eq, find, get, pipe, tap } from "riocuru";
import { assignTags } from "../ElasticBeanstalkCommon.js";
import ElasticBeanstalkSpec from "../ElasticBeanstalkSpec.js";

const providerConfig = { region: "us-west-2", accountId: () => "123456789012" };
const { filterLive } = pipe(
  {},
  ElasticBeanstalkSpec,
  find(eq(get("type"), "ApplicationVersion"))
);
const generate = filterLive({ providerConfig });
const version = { ApplicationName: "my-app", VersionLabel: "v1" };
const sample = {
  S3Bucket: "elasticbeanstalk-us-west-2",
  S3Key: "GenericSampleApplication",
};

test("omits the regional Elastic Beanstalk sample bundle", () =>
  assert.deepEqual(generate({ ...version, SourceBundle: sample }), version));

const checkSampleKey = (S3Bucket) => () =>
  assert.deepEqual(
    generate({ ...version, SourceBundle: { ...sample, S3Bucket } }),
    { ...version, SourceBundle: { ...sample, S3Bucket } }
  );

test(
  "preserves the sample key in a customer bucket",
  checkSampleKey("my-artifacts")
);
test(
  "preserves the sample key in another region",
  checkSampleKey("elasticbeanstalk-us-east-1")
);

const checkBundle =
  ({ S3Bucket, S3Key, expected }) =>
  () =>
    pipe(
      { ...version, SourceBundle: { S3Bucket, S3Key } },
      generate,
      get("SourceBundle"),
      tap((bundle) => assert.equal(bundle.S3Key, S3Key)),
      (bundle) => assert.equal(bundle.S3Bucket(), expected)
    );

test(
  "keeps a custom key in the regional bucket",
  checkBundle({
    S3Bucket: sample.S3Bucket,
    S3Key: "custom.zip",
    expected: "`elasticbeanstalk-${config.region}`",
  })
);

test(
  "substitutes the account and region only in the source bucket",
  checkBundle({
    S3Bucket: "elasticbeanstalk-us-west-2-123456789012",
    S3Key: "us-west-2/123456789012.zip",
    expected: "`elasticbeanstalk-${config.region}-${config.accountId()}`",
  })
);

test("accepts a version without a source bundle", () =>
  assert.deepEqual(generate(version), version));

const live = {
  ApplicationVersionArn:
    "arn:aws:elasticbeanstalk:us-west-2:123456789012:applicationversion/my-app/v1",
};
const tags = [{ Key: "team", Value: "platform" }];
const response = { ResourceTags: tags };
const endpoint = () => ({
  listTagsForResource: pipe(
    tap((params) =>
      assert.deepEqual(params, { ResourceArn: live.ApplicationVersionArn })
    ),
    () => Promise.resolve(response)
  ),
});

test("reads ResourceTags from listTagsForResource using the application version ARN", () =>
  pipe(
    live,
    assignTags({ endpoint, buildArn: get("ApplicationVersionArn") }),
    (result) => assert.deepEqual(result, { ...live, Tags: tags })
  ));
