import assert from "node:assert";
import path from "node:path";
import mime from "mime-types";

import { getFiles } from "./dumpster.js";

export const createResourcesS3Object = async ({
  provider,
  riocuru: { map, pipe },
}) => {
  const { config } = provider;
  const { DomainName, websiteDir } = config;
  const bucketName = DomainName;

  return pipe(
    () => websiteDir,
    getFiles,
    map((file) => ({
      type: "Object",
      group: "S3",
      dependencies: () => ({ bucket: bucketName }),
      properties: () => ({
        Key: file,
        ContentType: mime.lookup(file) || "text/plain",
        source: path.join(websiteDir, file),
      }),
    }))
  )();
};
