import assert from "assert";
import { S3Client } from "@aws-sdk/client-s3";
import Stream from "node:stream";
import { Upload } from "@aws-sdk/lib-storage";
import { defaultsDeep, pipe, tap, tryCatch, when } from "riocuru";

export const createS3Client = (env) =>
  pipe(
    tap((params) => {
      assert(env.S3_AWS_REGION);
    }),
    () => ({ region: env.S3_AWS_REGION }),
    when(
      () => env.S3_AWSAccessKeyId,
      defaultsDeep({
        credentials: {
          accessKeyId: env.S3_AWSAccessKeyId,
          secretAccessKey: env.S3_AWSSecretKey,
        },
      })
    ),
    (params) => new S3Client(params)
  );

export const createUploadStream = ({
  s3Client,
  stream,
  S3_BUCKET_KEY,
  S3_BUCKET,
}) =>
  pipe(
    tap(() => {
      assert(s3Client);
      assert(S3_BUCKET_KEY);
      assert(S3_BUCKET);
    }),
    () => new Stream.PassThrough(),
    tryCatch(
      (passThroughStream) =>
        pipe(
          () =>
            new Upload({
              client: s3Client,
              params: {
                Bucket: S3_BUCKET,
                Key: S3_BUCKET_KEY,
                Body: passThroughStream,
                ContentType: "text/plain",
              },
              queueSize: 4,
              partSize: 1024 * 1024 * 5,
              leavePartsOnError: false,
            }),
          tap(() => {
            stream.pipe(passThroughStream);
          }),
          tap((uploadStream) => {
            uploadStream.on("httpUploadProgress", (progress) => {
              console.log(progress);
            });
          })
        )(),
      (error) =>
        pipe(
          error,
          tap((error) => {
            console.log(error);
          }),
          (error) => Promise.reject(error)
        )
    )
  )();
