import assert from "assert";
import {
  and,
  assign,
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
import { lookup } from "@grucloud/mime-types";
import { walkDir } from "./walkDir.js";
import { putObject } from "./s3Client.js";
import createLogger from "../logger.js";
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
        (body) => ({
          body,
          bucket: s3Bucket,
          key: Path.join(s3Key, filename),
        }),
        assign({
          contentType: () =>
            pipe(filename, lookup, unless(identity, "text/plain")),
        }),
        tap(({ key, contentType }) => {
          logger.debug(`uploadFileToS3 ${s3Bucket} ${key}, ${contentType}`);
        }),
        putObject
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
