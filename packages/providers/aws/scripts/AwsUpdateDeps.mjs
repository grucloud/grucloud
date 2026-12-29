import assert from "assert";
import {
  append,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatMap,
  get,
  isEmpty,
  isIn,
  last,
  map,
  or,
  pipe,
  prepend,
  reduce,
  set,
  some,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import fs from "fs/promises";
import Path from "path";

const ExcludeFiles = ["node_modules", "docker", "kops", "cloudwan"];

const { GROUPS } = await import("../AwsProviderSpec.js");

const walkDirectory =
  (options) =>
  (directory) =>
    pipe(
      () => Path.resolve(directory),
      (thePath) => fs.readdir(thePath, { withFileTypes: true }),
      filterOut(pipe(get("name"), isIn(ExcludeFiles))),
      filter(
        or(
          callProp("isDirectory"),
          pipe(
            get("name"),
            callProp("endsWith", options.includePattern ?? "package.json")
          )
        )
      ),
      flatMap(
        pipe(
          switchCase(
            callProp("isDirectory"),
            ({ name }) =>
              pipe(
                () => Path.resolve(directory, name),
                pipe(
                  options,
                  set("pathsNested", [...(options.pathsNested ?? []), name]),
                  walkDirectory
                )
              )(),
            pipe(
              (dirent) => ({
                dirent,
                pathsNested: options.pathsNested ?? [],
              }),
              options.onFile,
              (result) => [result]
            )
          )
        )
      )
    )();

const findConfig = ({ dirent, packageJson }) => {
  let _content;
  return pipe(
    () => ["config.js", "primary/config.js"],
    some(
      tryCatch(
        pipe(
          (file) => Path.resolve(dirent.path, file),
          (configPath) => import(configPath),
          get("default"),
          (fn) => fn({}),
          get("includeGroups"),
          tap.if(isEmpty, () => {
            console.error("no includeGroups for ", dirent.path);
          }),
          reduce(
            (acc, group) =>
              pipe(
                () => GROUPS,
                find(eq(first, group)),
                last,
                switchCase(
                  isEmpty,
                  pipe(
                    tap.if(
                      () => group != "IAM",
                      () => {
                        console.log("cannot find ", group, "in", dirent.path);
                      }
                    ),
                    () => acc
                  ),
                  pipe(prepend("@grucloud/aws-client-"), (pkg) =>
                    pipe(
                      () => acc,
                      set(pkg, "^0.1.0"),
                      tap((params) => {
                        assert(params);
                      })
                    )()
                  )
                )
              )(),
            {}
          ),
          (dependencies) => ({
            ...packageJson,
            dependencies: { ...dependencies, ...packageJson.dependencies },
          }),
          tap((params) => {
            assert(params);
          }),
          (c) => JSON.stringify(c, null, 2),
          append("\n"),
          (newPackageJson) =>
            pipe(
              () => Path.resolve(dirent.path, "package.json"),
              tap((file) => {
                //console.log(file);
              }),
              tryCatch(
                (file) => fs.writeFile(file, newPackageJson),
                (error) => {
                  console.error(error);
                }
              )
            )(),
          tap((newPackageJson) => {
            _content = newPackageJson;
          })
        ),
        (_error, _file) => {
          return false;
        }
      )
    ),
    () => _content
  )();
};

const onFile = ({ dirent, pathsNested }) =>
  pipe(
    tap((params) => {
      assert(pathsNested);
    }),
    () => Path.resolve(dirent.path, dirent.name),
    (path) =>
      pipe(
        () => fs.readFile(path, "utf-8"),
        JSON.parse,
        (packageJson) => ({ dirent, packageJson }),
        findConfig,
        tap((params) => {
          assert(true);
        }),
        tap.if(isEmpty, () => {
          //  console.log("no config for ", path);
        }),
        () => path
      )()
  )();

tryCatch(
  pipe(
    () => "../../../examples/aws/",
    tap((params) => {
      assert(true);
    }),
    walkDirectory({ onFile }),
    callProp("join", "\n"),
    tap((params) => {
      // console.log(params);
    })
  ),
  (error) => {
    console.error(error);
    process.exit(1);
  }
)();
