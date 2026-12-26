import {
  all,
  append,
  assign,
  callProp,
  flatMap,
  forEach,
  get,
  pipe,
  reduce,
  tap,
} from "riocuru";

// The archive of the files that Docker builds:
// https://pubs.opengroup.org/onlinepubs/9699919799/utilities/pax.html#tag_20_92_13_06

const BLOCK = 512;

const CHECKSUM = 148;

const toOctal = (length) =>
  pipe(callProp("toString", 8), callProp("padStart", length, "0"));

const add = (...[total, byte]) => total + byte;

// The checksum counts as spaces in its own computation.
const toFields = ({ name, content }) => [
  [0, name],
  [100, "0000644\0"],
  [108, "0000000\0"],
  [116, "0000000\0"],
  [124, toOctal(11)(content.length)],
  [136, "00000000000\0"],
  [CHECKSUM, " ".repeat(8)],
  [156, "0"],
  [257, "ustar\0"],
  [263, "00"],
];

const writeChecksum = (header) =>
  pipe(header, reduce(add, 0), toOctal(6), (checksum) =>
    header.write(`${checksum}\0 `, CHECKSUM)
  );

const writeTo =
  (header) =>
  ([offset, text]) =>
    header.write(text, offset);

const createHeader = pipe(
  all({ header: () => Buffer.alloc(BLOCK), fields: toFields }),
  tap(({ header, fields }) => pipe(fields, forEach(writeTo(header)))),
  get("header"),
  tap(writeChecksum)
);

const createPadding = ({ content }) =>
  Buffer.alloc((BLOCK - (content.length % BLOCK)) % BLOCK);

const END = Buffer.alloc(2 * BLOCK);

// createTar({ Dockerfile: "FROM scratch" }) => a Buffer. The names have 100 characters at most.
export const createTar = pipe(
  Object.entries,
  flatMap(
    pipe(
      ([name, text]) => ({ name, content: Buffer.from(text) }),
      assign({ header: createHeader, padding: createPadding }),
      all([get("header"), get("content"), get("padding")])
    )
  ),
  append([END]),
  Buffer.concat
);
