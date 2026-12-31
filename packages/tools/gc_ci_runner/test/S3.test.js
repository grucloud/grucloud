import assert from "assert";
import { describe, it } from "node:test";
import Stream from "node:stream";
import { pipe, tap } from "riocuru";
import { ListObjectsV2 } from "@grucloud/aws-client-s3";
import { createS3Client, createUploadStream } from "../src/S3Client.js";

const S3_BUCKET = process.env.S3_BUCKET;
const stream = new Stream.PassThrough();

describe("S3", () => {
  assert(S3_BUCKET);

  it(
    "list s3 bucket",
    pipe(
      () => ({}),
      createS3Client(process.env),
      (s3Client) => s3Client(ListObjectsV2, { Bucket: S3_BUCKET, MaxKeys: 1 })
    )
  );

  it(
    "stream to s3 bucket",
    pipe(
      () => ({}),
      createS3Client(process.env),
      (s3Client) =>
        pipe(
          () => ({
            s3Client,
            stream,
            S3_BUCKET,
            S3_BUCKET_KEY: "test/stream-to-S3-test.txt",
          }),
          createUploadStream,
          (uploadStream) =>
            pipe(
              tap((params) => {
                stream.write("toto");
                stream.end("toto");
              }),
              () => uploadStream.done()
            )()
        )()
    )
  );
});
