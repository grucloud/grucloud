import assert from "node:assert";
import { callProp, eq, get, not, pipe, tap, tryCatch } from "riocuru";
import fs from "node:fs/promises";
import AdmZip from "adm-zip";

import crypto from "node:crypto";
import { createTagger } from "../AwsTagger.js";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";

export const fetchZip = () => (Location) =>
  pipe(
    tap(() => {
      assert(Location);
    }),
    () => ({}),
    AxiosMaker,
    callProp("get", Location, { responseType: "arraybuffer" }),
    get("data"),
    callProp("toString", "base64")
  )();

const fileExist = (path) =>
  tryCatch(
    pipe(() => fs.stat(path)),
    tap.if(eq(get("code"), "ENOENT"), (error) =>
      Promise.reject(Error(`The directory '${path}' does not exist`))
    )
  )();

export const createZipBuffer = ({ localPath }) =>
  pipe(
    tap(() => {
      assert(localPath);
    }),
    () => localPath,
    tap(fileExist),
    () => {
      const zip = new AdmZip();
      zip.addLocalFolder(localPath);
      return zip.toBuffer();
    }
  )();

export const computeHash256 = (ZipFile) =>
  pipe(
    tap(() => {
      assert(ZipFile);
    }),
    () => crypto.createHash("sha256").update(ZipFile).digest("base64")
  )();

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "Resource",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#tagResource-property
export const tagResource =
  ({ lambda }) =>
  ({ id, live }) =>
    pipe(
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ Resource: id, Tags }),
      lambda().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#untagResource-property
export const untagResource =
  ({ lambda }) =>
  ({ id }) =>
    pipe((TagKeys) => ({ Resource: id, TagKeys }), lambda().untagResource);
