import md5File from "md5-file";
import { pipe } from "riocuru";
export const md5FileBase64 = pipe(md5File, (md5) =>
  new Buffer.from(md5, "hex").toString("base64")
);

export const md5FileHex = pipe(md5File, (md5) =>
  new Buffer.from(md5, "hex").toString("hex")
);
