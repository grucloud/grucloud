import { describe, it } from "node:test";
import { pipe, tap, tryCatch } from "riocuru";
import { uploadDirToS3 } from "../../uploadDirToS3.js";
import Path from "node:path";
describe("UploadDirToS3", function () {
  it(
    "upload",
    { skip: !process.env.S3_AWS_REGION },
    pipe(
      () => Path.join(import.meta.dirname, "uploadDir"),
      (s3LocalDir) => ({
        s3Bucket: "grucloud-console-dev",
        s3Key: "test",
        s3LocalDir,
      }),
      tryCatch(
        uploadDirToS3,
        pipe(
          tap((error) => {
            console.log(error);
          }),
          (error) => Promise.reject(error)
        )
      )
    )
  );
});
