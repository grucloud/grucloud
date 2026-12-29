import assert from "node:assert";
import {
  AbortMultipartUploadCommand,
  CompleteMultipartUploadCommand,
  CreateMultipartUploadCommand,
  PutObjectCommand,
  S3Client,
  UploadPartCommand,
} from "@grucloud/aws-client-s3/v3";
import {
  assign,
  defaultsDeep,
  get,
  isEmpty,
  lte,
  not,
  pipe,
  reduce,
  reject,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";

const DEFAULT_PART_SIZE = 5 * 1024 * 1024;

export const createS3Client = (env) =>
  pipe(
    tap(() => {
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

const toBuffer = (chunk) =>
  Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);

const sendPart = ({ s3Client, Bucket, Key, UploadId, PartNumber, Body }) =>
  pipe(
    () =>
      s3Client.send(
        new UploadPartCommand({ Bucket, Key, UploadId, PartNumber, Body })
      ),
    ({ ETag }) => ({ ETag, PartNumber })
  )();

const ensureUploadId = ({ s3Client, Bucket, Key, ContentType, onUploadId }) =>
  when(
    not(get("uploadId")),
    assign({
      uploadId: pipe(
        () =>
          s3Client.send(
            new CreateMultipartUploadCommand({ Bucket, Key, ContentType })
          ),
        get("UploadId"),
        tap(onUploadId)
      ),
    })
  );

const flushParts = ({
  s3Client,
  Bucket,
  Key,
  ContentType,
  partSize,
  onUploadId,
}) => {
  const flush = (state) =>
    pipe(
      state,
      when(
        pipe(get("buffer.length"), lte(partSize)),
        pipe(
          ensureUploadId({ s3Client, Bucket, Key, ContentType, onUploadId }),
          assign({
            part: ({ uploadId, parts, buffer }) =>
              sendPart({
                s3Client,
                Bucket,
                Key,
                UploadId: uploadId,
                PartNumber: parts.length + 1,
                Body: buffer.subarray(0, partSize),
              }),
          }),
          assign({
            parts: ({ parts, part }) => [...parts, part],
            buffer: ({ buffer }) => buffer.subarray(partSize),
          }),
          flush
        )
      )
    );
  return flush;
};

const finishUpload = ({ s3Client, Bucket, Key, ContentType }) =>
  switchCase(
    get("uploadId"),
    pipe(
      when(
        pipe(get("buffer.length"), not(isEmpty)),
        assign({
          parts: ({ uploadId, parts, buffer }) =>
            pipe(
              () =>
                sendPart({
                  s3Client,
                  Bucket,
                  Key,
                  UploadId: uploadId,
                  PartNumber: parts.length + 1,
                  Body: buffer,
                }),
              (part) => [...parts, part]
            )(),
        })
      ),
      ({ uploadId, parts }) =>
        s3Client.send(
          new CompleteMultipartUploadCommand({
            Bucket,
            Key,
            UploadId: uploadId,
            MultipartUpload: { Parts: parts },
          })
        )
    ),
    ({ buffer }) =>
      s3Client.send(
        new PutObjectCommand({ Bucket, Key, Body: buffer, ContentType })
      )
  );

const abortIfStarted = ({ s3Client, Bucket, Key, uploadId }) =>
  when(
    () => uploadId,
    () =>
      s3Client.send(
        new AbortMultipartUploadCommand({ Bucket, Key, UploadId: uploadId })
      )
  );

export const createUploadStream = ({
  s3Client,
  stream,
  S3_BUCKET_KEY,
  S3_BUCKET,
  partSize = DEFAULT_PART_SIZE,
}) => {
  assert(s3Client);
  assert(S3_BUCKET_KEY);
  assert(S3_BUCKET);

  const ContentType = "text/plain";
  let activeUploadId;
  const ctx = {
    s3Client,
    Bucket: S3_BUCKET,
    Key: S3_BUCKET_KEY,
    ContentType,
    partSize,
    onUploadId: (id) => {
      activeUploadId = id;
    },
  };

  const promise = tryCatch(
    pipe(
      () => stream,
      reduce(
        (state, chunk) =>
          pipe(
            state,
            assign({
              buffer: ({ buffer }) => Buffer.concat([buffer, toBuffer(chunk)]),
            }),
            flushParts(ctx)
          ),
        { uploadId: undefined, parts: [], buffer: Buffer.alloc(0) }
      ),
      finishUpload(ctx)
    ),
    (error) =>
      pipe(
        () =>
          tryCatch(
            abortIfStarted({
              s3Client,
              Bucket: S3_BUCKET,
              Key: S3_BUCKET_KEY,
              uploadId: activeUploadId,
            }),
            () => {}
          )(),
        tap(() => {
          console.log(error);
        }),
        () => reject(error)
      )()
  )();

  return { done: () => promise };
};
