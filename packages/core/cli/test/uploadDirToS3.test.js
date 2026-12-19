import { uploadDirToS3 } from "../uploadDirToS3.js";
import Path from "node:path";
describe("UploadDirToS3", function () {
  before(async function () {
    if (!process.env.S3_AWS_REGION) {
      this.skip();
    }
  });

  it("upload", async () => {
    try {
      await uploadDirToS3({
        s3Bucket: "grucloud-console-dev",
        s3Key: "test",
        s3LocalDir: Path.join(import.meta.dirname, "uploadDir"),
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  });
});
