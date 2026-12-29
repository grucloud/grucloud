import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PassThrough } from "node:stream";
import { createUploadStream } from "../src/S3Client.js";

describe("createUploadStream", () => {
  it("uses PutObjectCommand for streams smaller than partSize", async () => {
    const calls = [];
    const s3Client = {
      send: async (cmd) => {
        calls.push(cmd);
        return { ETag: '"etag-1"' };
      },
    };
    const stream = new PassThrough();
    const upload = createUploadStream({
      s3Client,
      stream,
      S3_BUCKET: "my-bucket",
      S3_BUCKET_KEY: "logs/run.txt",
      partSize: 16,
    });
    stream.write("hello ");
    stream.end("world");
    await upload.done();

    assert.equal(calls.length, 1);
    assert.equal(calls[0].constructor.name, "PutObjectCommand");
    assert.equal(calls[0].input.Bucket, "my-bucket");
    assert.equal(calls[0].input.Key, "logs/run.txt");
    assert.equal(calls[0].input.ContentType, "text/plain");
    assert.equal(calls[0].input.Body.toString(), "hello world");
  });

  it("uses multipart upload for streams >= partSize", async () => {
    const calls = [];
    const s3Client = {
      send: async (cmd) => {
        calls.push(cmd);
        if (cmd.constructor.name === "CreateMultipartUploadCommand") {
          return { UploadId: "upload-123" };
        }
        if (cmd.constructor.name === "UploadPartCommand") {
          return { ETag: `"etag-${cmd.input.PartNumber}"` };
        }
        return {};
      },
    };
    const stream = new PassThrough();
    const upload = createUploadStream({
      s3Client,
      stream,
      S3_BUCKET: "my-bucket",
      S3_BUCKET_KEY: "logs/big.txt",
      partSize: 5,
    });
    stream.write("1234567");
    stream.end("890ab");
    await upload.done();

    assert.deepEqual(
      calls.map((c) => c.constructor.name),
      [
        "CreateMultipartUploadCommand",
        "UploadPartCommand",
        "UploadPartCommand",
        "UploadPartCommand",
        "CompleteMultipartUploadCommand",
      ]
    );
    assert.equal(calls[1].input.Body.toString(), "12345");
    assert.equal(calls[2].input.Body.toString(), "67890");
    assert.equal(calls[3].input.Body.toString(), "ab");
    assert.deepEqual(calls[4].input.MultipartUpload.Parts, [
      { ETag: '"etag-1"', PartNumber: 1 },
      { ETag: '"etag-2"', PartNumber: 2 },
      { ETag: '"etag-3"', PartNumber: 3 },
    ]);
  });

  it("aborts multipart upload on error", async () => {
    const calls = [];
    const s3Client = {
      send: async (cmd) => {
        calls.push(cmd.constructor.name);
        if (cmd.constructor.name === "CreateMultipartUploadCommand") {
          return { UploadId: "upload-err" };
        }
        if (cmd.constructor.name === "UploadPartCommand") {
          throw new Error("part failed");
        }
        return {};
      },
    };
    const stream = new PassThrough();
    const upload = createUploadStream({
      s3Client,
      stream,
      S3_BUCKET: "my-bucket",
      S3_BUCKET_KEY: "logs/err.txt",
      partSize: 4,
    });
    stream.end("123456");
    await assert.rejects(upload.done(), /part failed/);
    assert.deepEqual(calls, [
      "CreateMultipartUploadCommand",
      "UploadPartCommand",
      "AbortMultipartUploadCommand",
    ]);
  });
});
