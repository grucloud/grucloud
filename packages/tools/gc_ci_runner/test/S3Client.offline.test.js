import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PassThrough } from "node:stream";
import { createS3Client, createUploadStream } from "../src/S3Client.js";

import { all, pipe, tap, switchCase, eq, get, map, reject } from "riocuru";

const actionOf = get("action");

const send = (failPart) =>
  switchCase(
    eq(actionOf, "CreateMultipartUpload"),
    () => ({ UploadId: "upload-123" }),
    eq(actionOf, "UploadPart"),
    switchCase(
      () => failPart,
      () => reject(new Error("part failed")),
      ({ input }) => ({ ETag: `"etag-${input.PartNumber}"` })
    ),
    () => ({})
  );

const upload = ({
  partSize,
  key,
  first,
  last,
  failPart,
  stream = new PassThrough(),
  calls = [],
}) =>
  pipe(
    {
      s3Client: (...[operation, input]) =>
        pipe(
          operation,
          all({ action: get("action"), input }),
          tap((request) => {
            calls.push(request);
          }),
          send(failPart)
        ),
      stream,
      S3_BUCKET: "my-bucket",
      S3_BUCKET_KEY: key,
      partSize,
    },
    createUploadStream,
    tap(() => {
      stream.write(first);
      stream.end(last);
    }),
    switchCase(
      () => failPart,
      ({ done }) => assert.rejects(done(), /part failed/),
      ({ done }) => done()
    ),
    () => calls
  );

describe("createUploadStream", () => {
  it("uses PutObject for streams smaller than partSize", () =>
    pipe(
      { partSize: 16, key: "logs/run.txt", first: "hello ", last: "world" },
      upload,
      tap((calls) => {
        assert.equal(calls.length, 1);
        assert.equal(calls[0].action, "PutObject");
        assert.equal(calls[0].input.Bucket, "my-bucket");
        assert.equal(calls[0].input.Key, "logs/run.txt");
        assert.equal(calls[0].input.ContentType, "text/plain");
        assert.equal(calls[0].input.Body.toString(), "hello world");
      })
    ));

  it("uses multipart upload for streams >= partSize", () =>
    pipe(
      { partSize: 5, key: "logs/big.txt", first: "1234567", last: "890ab" },
      upload,
      tap((calls) => {
        assert.deepEqual(pipe(calls, map(actionOf)), [
          "CreateMultipartUpload",
          "UploadPart",
          "UploadPart",
          "UploadPart",
          "CompleteMultipartUpload",
        ]);
        assert.equal(calls[1].input.Body.toString(), "12345");
        assert.equal(calls[2].input.Body.toString(), "67890");
        assert.equal(calls[3].input.Body.toString(), "ab");
        assert.deepEqual(calls[4].input.MultipartUpload.Parts, [
          { ETag: '"etag-1"', PartNumber: 1 },
          { ETag: '"etag-2"', PartNumber: 2 },
          { ETag: '"etag-3"', PartNumber: 3 },
        ]);
      })
    ));

  it("skips the trailing part when the last chunk fills a part", () =>
    pipe(
      { partSize: 4, key: "logs/full.txt", first: "1234", last: "5678" },
      upload,
      map(actionOf),
      tap((names) => {
        assert.deepEqual(names, [
          "CreateMultipartUpload",
          "UploadPart",
          "UploadPart",
          "CompleteMultipartUpload",
        ]);
      })
    ));

  it("aborts multipart upload on error", () =>
    pipe(
      {
        partSize: 4,
        key: "logs/err.txt",
        first: "123",
        last: "456",
        failPart: true,
      },
      upload,
      map(actionOf),
      tap((names) => {
        assert.deepEqual(names, [
          "CreateMultipartUpload",
          "UploadPart",
          "AbortMultipartUpload",
        ]);
      })
    ));
});

const put = (...[url, { method, headers, body }]) =>
  pipe(
    body,
    tap(() => {
      assert.equal(method, "PUT");
      assert.equal(url.hostname, "s3.example.org");
      assert.equal(url.pathname, "/my-bucket/log.txt");
      assert.match(headers.authorization, /Credential=TEST\//);
      assert.deepEqual(body, new TextEncoder().encode("hello"));
    }),
    () => new Response(null, { headers: { etag: '"uploaded"' } })
  );

it("signs a small upload with the native S3 client", (context) =>
  pipe(
    tap(() => {
      context.mock.method(globalThis, "fetch", put);
    }),
    createS3Client({
      S3_AWS_REGION: "us-east-1",
      S3_AWSAccessKeyId: "TEST",
      S3_AWSSecretKey: "secret",
      AWS_ENDPOINT_URL_S3: "https://s3.example.org",
    }),
    (s3Client) => ({
      s3Client,
      stream: PassThrough.from([Buffer.from("hello")]),
      S3_BUCKET: "my-bucket",
      S3_BUCKET_KEY: "log.txt",
    }),
    createUploadStream,
    ({ done }) => done(),
    (result) => assert.equal(result.ETag, '"uploaded"')
  )());
