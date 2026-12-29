import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PassThrough } from "node:stream";
import { createUploadStream } from "../src/S3Client.js";

import { pipe, tap, switchCase, eq, get, map, reject } from "riocuru";

const commandName = get("constructor.name");

const send = (failPart) =>
  switchCase(
    eq(commandName, "CreateMultipartUploadCommand"),
    () => ({ UploadId: "upload-123" }),
    eq(commandName, "UploadPartCommand"),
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
      s3Client: {
        send: pipe(
          tap((command) => {
            calls.push(command);
          }),
          send(failPart)
        ),
      },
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
  it("uses PutObjectCommand for streams smaller than partSize", () =>
    pipe(
      { partSize: 16, key: "logs/run.txt", first: "hello ", last: "world" },
      upload,
      tap((calls) => {
        assert.equal(calls.length, 1);
        assert.equal(calls[0].constructor.name, "PutObjectCommand");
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
        assert.deepEqual(pipe(calls, map(commandName)), [
          "CreateMultipartUploadCommand",
          "UploadPartCommand",
          "UploadPartCommand",
          "UploadPartCommand",
          "CompleteMultipartUploadCommand",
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
      map(commandName),
      tap((names) => {
        assert.deepEqual(names, [
          "CreateMultipartUploadCommand",
          "UploadPartCommand",
          "UploadPartCommand",
          "CompleteMultipartUploadCommand",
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
      map(commandName),
      tap((names) => {
        assert.deepEqual(names, [
          "CreateMultipartUploadCommand",
          "UploadPartCommand",
          "AbortMultipartUploadCommand",
        ]);
      })
    ));
});
