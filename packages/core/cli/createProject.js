import assert from "assert";
import {
  all,
  assign,
  eq,
  get,
  identity,
  isEmpty,
  not,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
import prompts from "prompts";
import path from "path";
import { promises as fs } from "fs";
import shell from "shelljs";
import live from "shelljs-live/promise";
import createLogger from "../logger.js";
import { createProjectAws } from "./providers/createProjectAws.js";
import { createProjectGoogle } from "./providers/createProjectGoogle.js";
import { createProjectAzure } from "./providers/createProjectAzure.js";
import { createProjectK8s } from "./providers/createProjectK8s.js";
const logger = createLogger({ prefix: "Infra" });

// NPM removes the .gitignore file when publishing the package
const GitIgnoreContent = `
*.env
*.log
*.pem
node_modules
`;

const promptProvider = pipe(
  () => ({
    type: "select",
    name: "provider",
    message: "Cloud Provider",
    choices: [
      { title: "AWS", description: "Amazon Web Service", value: "aws" },
      {
        title: "Azure",
        description: "Microsoft Azure",
        value: "azure",
      },
      {
        title: "GCP",
        description: "Google Cloud Platform",
        value: "google",
      },
      {
        title: "K8s",
        description: "Kubernetes",
        value: "k8s",
      },
    ],
  }),
  prompts,
  get("provider")
);

const promptProjectName = pipe(
  () => ({
    type: "text",
    name: "projectName",
    message: "Project's name",
    validate: switchCase(isEmpty, `should not be empty`, true),
  }),
  prompts,
  get("projectName")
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
              not(eq(identity, "node_modules")),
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

const npmInstall = ({ provider, dirs: { destination } }) =>
  pipe(
    tap((params) => {
      console.log(`cd ${destination}`);
    }),
    () =>
      shell.cd(destination, {
        silent: false,
      }),
    tap((params) => {
      console.log(`npm install`);
    }),
    () => ["npm", "install"],
    live
  )();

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

export const createProject =
  ({ programOptions }) =>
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
      when(eq(get("provider"), "aws"), createProjectAws({})),
      when(eq(get("provider"), "google"), createProjectGoogle({})),
      when(eq(get("provider"), "azure"), createProjectAzure({})),
      when(eq(get("provider"), "k8s"), createProjectK8s({})),
      tap(updatePackageJson),
      tap(writeConfigToFile),
      tap(writeGitIgnore),
      tap(npmInstall),
      tap(displayGuide)
    )();

export { writeConfigToFile };
