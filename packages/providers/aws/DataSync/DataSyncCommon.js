import assert from "node:assert";
import {
  assign,
  eq,
  find,
  first,
  get,
  isEmpty,
  objOf,
  pipe,
  tap,
  tryCatch,
  when,
  replace,
  split,
} from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "Keys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("ResourceArn"),
          endpoint().listTagsForResource,
          get("Tags")
        ),
        (error) => []
      ),
    })
  );

const findS3FromLocationUri = ({ lives, config }) =>
  pipe(
    get("LocationUri"),
    replace("s3://", ""),
    split("/"),
    first,
    tap((bucketName) => {
      assert(bucketName);
    })
  );

export { findS3FromLocationUri };

const findEfsFromLocation = ({ lives, config }) =>
  pipe(
    get("LocationUri"),
    tap((LocationUri) => {
      assert(LocationUri);
    }),
    replace(`efs://${config.region}.`, ""),
    split("/"),
    first,
    tap((fsId) => {
      assert(fsId);
    }),
    (fsId) =>
      pipe(
        lives.getByType({
          type: "FileSystem",
          group: "EFS",
          providerName: config.providerName,
        }),
        find(eq(get("live.FileSystemId"), fsId))
      )()
  );

export { findEfsFromLocation };

const findFsxFromLocation = ({ lives, config }) =>
  pipe(
    get("LocationUri"),
    tap((LocationUri) => {
      assert(LocationUri);
    }),
    replace(`fsxl://${config.region}.`, ""),
    replace(`fsxz://${config.region}.`, ""),
    replace(`fsxw://${config.region}.`, ""),
    split("/"),
    first,
    tap((fsId) => {
      assert(fsId);
    }),
    (fsId) =>
      pipe(
        lives.getByType({
          type: "FileSystem",
          group: "FSx",
          providerName: config.providerName,
        }),
        find(eq(get("live.FileSystemId"), fsId)),
        when(isEmpty, () => ({ name: fsId, id: fsId }))
      )()
  );

export { findFsxFromLocation };
