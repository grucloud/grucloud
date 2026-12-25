import { resolve } from "node:path";
import { readdir } from "node:fs/promises";
import { filter, includes, map, pipe } from "riocuru";

const makeDomainName = ({ DomainName, stage }) =>
  `${stage == "production" ? "" : `${stage}.`}${DomainName}`;

export { makeDomainName };

const exludesFiles = [".DS_Store"];

const getFilesWalk = ({ dir, dirResolved }) =>
  pipe(
    () => readdir(dir, { withFileTypes: true }),
    // TODO use isIn filterOut
    filter(({ name }) => !includes(name)(exludesFiles)),
    map((dirent) => {
      const res = resolve(dir, dirent.name);
      return dirent.isDirectory()
        ? getFilesWalk({ dir: res, dirResolved })
        : res;
    }),
    (files) => files.flat(),
    map((file) => file.replace(`${dirResolved}/`, ""))
  )();

export const getFiles = async (dir) => {
  const dirResolved = resolve(dir);
  const files = await getFilesWalk({ dir, dirResolved });
  return files;
};
