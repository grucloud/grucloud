import assert from "assert";
import {
  all,
  applyTo,
  assign,
  eq,
  find,
  get,
  isEmpty,
  map,
  not,
  pick,
  pipe,
  reject,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import path from "path";
import { pathToFileURL } from "node:url";
import { promises as fs } from "fs";
import { runLive } from "../utils/shellRun.js";
import createLogger from "../logger.js";
import { promptOrExit } from "./providers/createProjectCommon.js";
const logger = createLogger({ prefix: "Infra" });

// NPM removes the .gitignore file when publishing the package
const GitIgnoreContent = `
*.env
*.log
*.pem
node_modules
`;

// The code of each provider is not in gc, it is in the package of the provider.
const PROVIDERS = [
  {
    title: "AWS",
    description: "Amazon Web Service",
    value: "aws",
    factory: "createProjectAws",
  },
  {
    title: "Azure",
    description: "Microsoft Azure",
    value: "azure",
    factory: "createProjectAzure",
  },
  {
    title: "GCP",
    description: "Google Cloud Platform",
    value: "google",
    factory: "createProjectGoogle",
  },
  {
    title: "K8s",
    description: "Kubernetes",
    value: "k8s",
    factory: "createProjectK8s",
  },
];

const promptProvider = pipe(
  () => PROVIDERS,
  map(pick(["title", "description", "value"])),
  (choices) => ({ type: "select", message: "Cloud Provider", choices }),
  promptOrExit
);

const promptProjectName = pipe(
  () => ({
    type: "text",
    message: "Project's name",
    validate: switchCase(isEmpty, `should not be empty`, true),
  }),
  promptOrExit
);

const writeDirectory =
  ({ commandOptions, programOptions }) =>
  ({ provider, projectName }) =>
    pipe(
      tap((params) => {
        assert(provider);
        assert(projectName);
      }),
      () => programOptions,
      get("workingDirectory", process.cwd()),
      all({
        source: () =>
          path.resolve(import.meta.dirname, "../template", provider),
        destination: (workingDirectory) =>
          path.resolve(workingDirectory, projectName),
      }),
      tap(({ source, destination }) => {
        logger.debug(`from ${source} to ${destination}`);
      }),
      tap(({ source, destination }) =>
        fs.cp(source, destination, {
          recursive: true,
          filter: (sourceFile) =>
            pipe(
              () => sourceFile,
              path.basename,
              not(eq("node_modules")),
              tap((params) => {
                logger.debug(`copy ${sourceFile}`);
              })
            )(),
        })
      ),
      tap((params) => {
        logger.debug(`copied`);
      })
    )();

const displayGuide = ({ provider, dirs: { destination } }) =>
  pipe(
    tap((params) => {
      console.log(`New ${provider} project created in ${destination}`);
      console.log(`What to do next ?`);
      console.log(`Step 1: cd ${destination}`);
      console.log(`Step 2: gc init`);
      console.log(`Step 3: gc list --graph`);
      console.log(`Step 5: gc gencode`);
      console.log(`Step 6: gc destroy`);
      console.log(`Step 7: gc apply`);
    })
  )();

const npmInstall = ({ dirs: { destination } }) =>
  pipe(
    "npm install",
    tap((command) => console.log(`${command} in ${destination}`)),
    runLive(destination)
  );

const writeToFile = (filename) => (content) => fs.writeFile(filename, content);
const writeFileContent = (content) => (filename) =>
  fs.writeFile(filename, content);

const updatePackageJson = ({ projectName, dirs: { destination } }) =>
  pipe(
    tap(() => {
      assert(destination);
      assert(projectName);
    }),
    () => path.resolve(destination, "package.json"),
    (filename) =>
      pipe(
        () => fs.readFile(filename, "utf-8"),
        JSON.parse,
        assign({ name: () => projectName }),
        (content) => JSON.stringify(content, null, 2),
        writeToFile(filename)
      )()
  )();

const writeConfigToFile = ({ config, dirs: { destination } }) =>
  pipe(
    tap(() => {
      assert(destination);
      assert(config);
    }),
    () => path.resolve(destination, "config.js"),
    writeFileContent(config)
  )();

const writeGitIgnore = ({ dirs: { destination } }) =>
  pipe(
    tap(() => {
      assert(destination);
    }),
    () => path.resolve(destination, ".gitignore"),
    writeFileContent(GitIgnoreContent)
  )();

// The providers of the grucloud repo, when gc runs from it
const REPO_PROVIDERS = path.resolve(import.meta.dirname, "../../providers");

const access = (file) => fs.access(file);

const fileExists = tryCatch(
  pipe(access, () => true),
  () => false
);

const missingFactory = ({ packageName, factory }) =>
  reject(
    new Error(
      `${packageName} has no ${factory}.js, a more recent version is required`
    )
  );

// npm install downloads the provider in the project, with the code which creates the project.
const createWithProvider = (repoProviders) => (context) =>
  pipe(
    PROVIDERS,
    find(eq(get("value"), context.provider)),
    ({ factory, value }) => ({
      factory,
      packageName: `@grucloud/provider-${value}`,
      directories: [
        path.resolve(repoProviders, value),
        path.resolve(
          context.dirs.destination,
          `node_modules/@grucloud/provider-${value}`
        ),
      ],
    }),
    assign({
      file: ({ directories, factory }) =>
        pipe(
          directories,
          map((directory) => path.join(directory, `${factory}.js`)),
          find(fileExists)
        ),
    }),
    switchCase(
      get("file"),
      ({ file, factory }) =>
        pipe(
          file,
          pathToFileURL,
          (url) => import(url),
          get(factory),
          applyTo({}),
          applyTo(context)
        ),
      missingFactory
    )
  );

export const createProject =
  ({ programOptions, repoProviders = REPO_PROVIDERS }) =>
  (commandOptions) =>
    pipe(
      () => ({}),
      assign({
        provider: promptProvider,
      }),
      assign({
        projectName: promptProjectName,
      }),
      assign({
        dirs: writeDirectory({ commandOptions, programOptions }),
        profile: () => commandOptions.profile ?? "",
      }),
      tap(updatePackageJson),
      tap(writeGitIgnore),
      tap(npmInstall),
      createWithProvider(repoProviders),
      tap(writeConfigToFile),
      tap(displayGuide)
    )();

export { writeConfigToFile };
