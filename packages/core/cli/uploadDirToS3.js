import assert from "assert";
import {
  and,
  assign,
  defaultsDeep,
  gt,
  identity,
  map,
  objOf,
  pipe,
  size,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import Path from "path";
import { promises as fs } from "fs";
import mime from "mime-types";
import { walkDir } from "./walkDir.js";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import createLogger from "../logger.js";
const createS3Client = (env) =>
  pipe(
    tap((params) => {
      assert(env);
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
  )();

const logger = createLogger({ prefix: "uploadDirToS3" });

const uploadFileToS3 =
  ({ s3Bucket, s3Key, s3LocalDir }) =>
  (filename) =>
    tryCatch(
      pipe(
        tap((params) => {
          assert(s3Bucket);
          assert(s3LocalDir);
          assert(s3Key);
        }),
        () => Path.resolve(s3LocalDir, filename),
        fs.readFile,
        (Body) => ({
          Body,
          Bucket: s3Bucket,
          Key: Path.join(s3Key, filename),
        }),
        assign({
          ContentType: () =>
            pipe(
              filename,
              mime.lookup,
              unless(identity, "text/plain")
            ),
        }),
        tap(({ Key, ContentType }) => {
          logger.debug(`uploadFileToS3 ${s3Bucket} ${Key}, ${ContentType}`);
        }),
        (input) => new PutObjectCommand(input),
        (command) => createS3Client(process.env).send(command)
      ),
      pipe(
        tap((error) => {
          logger.error(`uploadFileToS3 ${error}`);
        }),
        objOf("error")
      )
    )();

export const uploadDirToS3 = ({ s3Bucket, s3Key, s3LocalDir = "artifacts" }) =>
  when(
    and(
      () => s3Bucket,
      () => s3Key
    ),
    pipe(
      tap(() => {
        logger.debug(`uploadDirToS3 ${s3Bucket} ${s3Key}, from ${s3LocalDir}`);
        assert(s3Bucket);
        assert(s3Key);
      }),
      () => "",
      walkDir({ baseDir: s3LocalDir }),
      tap((files) => {
        assert(files);
        logger.debug(`uploadDirToS3 #files ${files.length}`);
      }),
      tap.if(gt(size, 10), () =>
        Promise.reject(Error("Trying to upload too many files"))
      ),
      map.pool(10, uploadFileToS3({ s3LocalDir, s3Bucket, s3Key })),
      tap((params) => {
        logger.debug(`uploadDirToS3 done`);
      })
    )
  )();
