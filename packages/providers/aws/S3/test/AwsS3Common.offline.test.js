import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  all,
  callProp,
  eq,
  find,
  forEach,
  get,
  first,
  identity,
  last,
  pick,
  pipe,
  switchCase,
} from "riocuru";
import { mockRequests } from "../../test/mockAws.js";
import { AwsS3Bucket } from "../AwsS3Bucket.js";
import { createS3, createSignObjectUrl } from "../AwsS3Common.js";

const config = {
  region: "eu-west-2",
  partition: "aws",
  retryDelay: 1,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const Bucket = "my-bucket";

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const networkError = (error) => () =>
  Promise.reject(Object.assign(new Error("reason"), error));

const status = (status) => () => new Response("", { status });

const TAGS =
  "<Tagging><TagSet><Tag><Key>a</Key><Value>b</Value></Tag></TagSet></Tagging>";

const tags = () => new Response(TAGS);

const getTags = (input) => createS3()(config)().getBucketTagging(input);

// Gives the answers in order
const callWith = ({ t, answers }) =>
  pipe(
    { t, answer: () => answers.shift()() },
    mockRequests,
    all({ handle: identity, output: pipe(() => ({ Bucket }), getTags) }),
    ({ handle, output }) => ({ output, calls: handle.mock.callCount() })
  );

const ATTEMPTS = [
  ["one answer", [tags], 1],
  ["a busy server", [status(503), tags], 2],
  ["a cut connection", [networkError({ code: "ECONNRESET" }), tags], 2],
  ["a closed connection", [networkError({ code: "EPIPE" }), tags], 2],
  ["no connection", [networkError({ name: "TimeoutError" }), tags], 2],
];

describe("the client of S3", () => {
  pipe(
    ATTEMPTS,
    forEach(([name, answers, calls]) =>
      it(name, (t) =>
        pipe(
          { t, answers },
          callWith,
          equalTo({ output: { TagSet: [{ Key: "a", Value: "b" }] }, calls })
        )
      )
    )
  );

  it("does not try again when S3 refuses", (t) =>
    assert.rejects(callWith({ t, answers: [status(404), tags] }), {
      name: "NotFound",
    }));

  it("gives the code of a network error", (t) =>
    assert.rejects(
      callWith({ t, answers: [networkError({ code: "EACCES" })] }),
      {
        code: "EACCES",
        message: "reason",
      }
    ));
});

it("signs the URL of an object", () =>
  pipe(
    { Bucket, Key: "a b.txt" },
    createSignObjectUrl(config),
    (url) => new URL(url),
    ({ origin, pathname, searchParams }) => [
      origin,
      pathname,
      searchParams.get("X-Amz-Expires"),
    ],
    equalTo([
      "https://my-bucket.s3.eu-west-2.amazonaws.com",
      "/a%20b.txt",
      "900",
    ])
  ));

const NOT_FOUND = "<Error><Code>NoSuchBucketPolicy</Code></Error>";

const ANSWERS = [
  [
    "?encryption",
    "<ServerSideEncryptionConfiguration><Rule><ApplyServerSideEncryptionByDefault><SSEAlgorithm>AES256</SSEAlgorithm></ApplyServerSideEncryptionByDefault><BucketKeyEnabled>false</BucketKeyEnabled><BlockedEncryptionTypes><EncryptionType>SSE-C</EncryptionType></BlockedEncryptionTypes></Rule></ServerSideEncryptionConfiguration>",
  ],
  [
    "?lifecycle",
    "<LifecycleConfiguration><Rule><ID>a</ID><Status>Enabled</Status></Rule></LifecycleConfiguration>",
  ],
  [
    "?logging",
    "<BucketLoggingStatus><LoggingEnabled><TargetBucket>logs</TargetBucket><TargetPrefix/><TargetObjectKeyFormat><SimplePrefix/></TargetObjectKeyFormat></LoggingEnabled></BucketLoggingStatus>",
  ],
  ["?policy", NOT_FOUND],
  ["?acl", "<AccessControlPolicy/>"],
];

const HEADERS = {
  "x-amz-transition-default-minimum-object-size": "all_storage_classes_128K",
};

const answerOf = ({ url: { search } }) =>
  pipe(
    ANSWERS,
    find(eq(first, search)),
    switchCase(Boolean, last, ""),
    (body) => new Response(body, { headers: HEADERS })
  );

it("a bucket does not have the defaults that S3 adds", (t) =>
  pipe(
    { t, answer: answerOf },
    mockRequests,
    () => ({ spec: { type: "Bucket" }, config }),
    AwsS3Bucket,
    callProp("getByName", { name: Bucket, getTags: false }),
    pick([
      "ServerSideEncryptionConfiguration",
      "LifecycleConfiguration",
      "BucketLoggingStatus",
      "Policy",
    ]),
    equalTo({
      ServerSideEncryptionConfiguration: {
        Rules: [
          { ApplyServerSideEncryptionByDefault: { SSEAlgorithm: "AES256" } },
        ],
      },
      LifecycleConfiguration: { Rules: [{ ID: "a", Status: "Enabled" }] },
      BucketLoggingStatus: {
        LoggingEnabled: { TargetBucket: "logs", TargetPrefix: "" },
      },
    })
  ));

const BUCKETS =
  "<ListAllMyBucketsResult><Buckets><Bucket><Name>a</Name><BucketRegion>eu-west-2</BucketRegion><BucketArn>arn:aws:s3:::a</BucketArn></Bucket></Buckets></ListAllMyBucketsResult>";

const listAnswer = pipe(
  get("url.search"),
  switchCase(eq("?x-id=ListBuckets"), BUCKETS, TAGS),
  (body) => new Response(body)
);

it("the list only has the fields of the resources", (t) =>
  pipe(
    { t, answer: listAnswer },
    mockRequests,
    () => ({ spec: { type: "Bucket" }, config }),
    AwsS3Bucket,
    callProp("getList", { deep: false }),
    equalTo([{ Name: "a", Tags: [{ Key: "a", Value: "b" }] }])
  ));
