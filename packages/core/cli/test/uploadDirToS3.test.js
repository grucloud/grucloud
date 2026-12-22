import { get, not, pipe, tap, tryCatch } from "riocuru";
import { uploadDirToS3 } from "../uploadDirToS3.js";
import Path from "node:path";
describe("UploadDirToS3", function () {
  before(function () {
    pipe(
      process.env,
      tap.if(not(get("S3_AWS_REGION")), () => {
        this.skip();
      })
    );
  });

  it("upload", () => {
    const s3LocalDir = Path.join(import.meta.dirname, "uploadDir");
    return pipe(
      {
        s3Bucket: "grucloud-console-dev",
        s3Key: "test",
        s3LocalDir,
      },
      tryCatch(uploadDirToS3, (error) => {
        console.log(error);
        return Promise.reject(error);
      })
    );
  });
});
