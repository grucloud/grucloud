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
  all,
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
  unless,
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

const toBuffer = unless(Buffer.isBuffer, (chunk) => Buffer.from(chunk));

const sendPart = ({ s3Client, Bucket, Key, UploadId, PartNumber, Body }) =>
  pipe(
    () =>
      s3Client.send(
        new UploadPartCommand({ Bucket, Key, UploadId, PartNumber, Body })
      ),
    all({ ETag: get("ETag"), PartNumber })
  )();

const ensureUploadId = (ctx) =>
  when(
    not(get("uploadId")),
    assign({
      uploadId: pipe(
        () =>
          ctx.s3Client.send(
            new CreateMultipartUploadCommand({
              Bucket: ctx.Bucket,
              Key: ctx.Key,
              ContentType: ctx.ContentType,
            })
          ),
        get("UploadId"),
        tap((id) => {
          ctx.uploadId = id;
        })
      ),
    })
  );

const uploadPart = ({ s3Client, Bucket, Key, partSize }) =>
  pipe(
    ({ uploadId, parts, buffer }) => ({
      s3Client,
      Bucket,
      Key,
      UploadId: uploadId,
      PartNumber: parts.length + 1,
      Body: buffer.subarray(0, partSize),
    }),
    sendPart
  );

const flushParts = (ctx) =>
  when(
    pipe(get("buffer.length"), lte(ctx.partSize)),
    pipe(
      ensureUploadId(ctx),
      assign({ part: uploadPart(ctx) }),
      assign({
        parts: ({ parts, part }) => [...parts, part],
        buffer: ({ buffer }) => buffer.subarray(ctx.partSize),
      }),
      (state) => flushParts(ctx)(state)
    )
  );

const finishUpload = ({ s3Client, Bucket, Key, ContentType, partSize }) =>
  switchCase(
    get("uploadId"),
    pipe(
      when(
        pipe(get("buffer"), not(isEmpty)),
        pipe(
          assign({ part: uploadPart({ s3Client, Bucket, Key, partSize }) }),
          assign({ parts: ({ parts, part }) => [...parts, part] })
        )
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

const appendChunk = (chunk) =>
  pipe(({ buffer }) => [buffer, toBuffer(chunk)], Buffer.concat);

const ignoreAbortError = () => undefined;

const startUpload = (ctx) =>
  tryCatch(
    pipe(
      () => ctx.stream,
      reduce(
        (state, chunk) =>
          pipe(state, assign({ buffer: appendChunk(chunk) }), flushParts(ctx)),
        { uploadId: undefined, parts: [], buffer: Buffer.alloc(0) }
      ),
      finishUpload(ctx)
    ),
    (error) =>
      pipe(
        () => tryCatch(abortIfStarted(ctx), ignoreAbortError)(),
        tap(() => {
          console.log(error);
        }),
        () => reject(error)
      )()
  )();

export const createUploadStream = ({
  s3Client,
  stream,
  S3_BUCKET_KEY,
  S3_BUCKET,
  partSize = DEFAULT_PART_SIZE,
}) =>
  pipe(
    {
      s3Client,
      stream,
      Bucket: S3_BUCKET,
      Key: S3_BUCKET_KEY,
      ContentType: "text/plain",
      partSize,
    },
    tap((ctx) => {
      assert(s3Client);
      assert(S3_BUCKET_KEY);
      assert(S3_BUCKET);
      ctx.promise = startUpload(ctx);
    }),
    ({ promise }) => ({ done: () => promise })
  );
