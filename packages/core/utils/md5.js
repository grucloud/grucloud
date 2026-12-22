import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { callProp, pipe, tap } from "riocuru";

const md5File = (encoding) => (file) =>
  pipe(
    "md5",
    createHash,
    tap((hash) => pipeline(createReadStream(file), hash)),
    callProp("digest", encoding)
  );

export const md5FileBase64 = md5File("base64");
export const md5FileHex = md5File("hex");
