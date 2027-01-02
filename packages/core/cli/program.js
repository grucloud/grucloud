import assert from "assert";
import path from "path";
import { callProp, get, last, not, objOf, pipe, tap, tryCatch, split } from "riocuru";
import { createRequire } from "node:module";
import { run } from "@grucloud/commander";
import { Cli } from "./cliCommands.js";
import { createInfra } from "./infra.js";
import * as YAML from "./json2yaml.js";
import util from "node:util";
import { uploadDirToS3 } from "./uploadDirToS3.js";
import { createProject } from "./createProject.js";
import { connectToWebSocketServer, waitForDelivery } from "./websocket.js";
const pkg = createRequire(import.meta.url)("../package.json");

const optionFilteredByProvider = {
  flags: "-p, --provider <value>",
  description: "Filter by provider, multiple values allowed",
  isMany: true,
};

const optionFilteredByResourceGroup = {
  flags: "--resource-group <value>",
  description: "Azure only: Filter by resource groups, multiple values allowed",
  isMany: true,
};

const optionFilteredByTypes = {
  flags: "-t, --types <value>",
  description: "Include by type, multiple values allowed",
  isMany: true,
};
const optionFilteredByGroups = {
  flags: "--include-groups <value>",
  description: "Include by group, multiple values allowed",
  isMany: true,
};
const optionExcludesByTypes = {
  flags: "-e, --types-exclude <value>",
  description: "Exclude by type, multiple values allowed",
  isMany: true,
};

const optionFileResourceTree = {
  flags: "--svg-file <svgFile>",
  description: "output filename for the resource mind map",
  default: "artifacts/resources-mindmap.svg",
};

const optionDotFileTarget = {
  flags: "--svg-file <svgFile>",
  description: "output filename for the target diagram",
  default: "artifacts/diagram-target.svg",
};
const optionDotFileLive = {
  flags: "--svg-file <svgFile>",
  description: "output filename for the live diagram",
  default: "artifacts/diagram-live.svg",
};

const handleError = pipe(
  tap.if(not(get("error.displayed")), (error) => {
    console.error(YAML.stringify(util.inspect(error, { depth: 8 })));
  }),
  objOf("error")
);

const defautTitle = pipe(
  process,
  callProp("cwd"),
  split(path.sep),
  last
);

const infraOptions = ({ infra, config, stage }) => ({
  infraFileName: infra,
  configFileName: config,
  stage: stage ?? process.env.STAGE ?? "dev",
});

const sendData = (ws) => (data) => ws.send(data);

const sendEndCommand = ({ ws }) =>
  pipe(
    () => ({
      command: "end",
      data: {
        memoryUsed: process.memoryUsage().heapUsed / 1024 / 1024,
      },
    }),
    JSON.stringify,
    sendData(ws)
  );

const runCommand =
  (commandName) =>
  ({ programOptions, commandOptions }) =>
    pipe(
      () => programOptions,
      connectToWebSocketServer,
      (ws) =>
        pipe(
          tryCatch(
            pipe(
              () => programOptions,
              infraOptions,
              createInfra({ commandOptions, programOptions }),
              ({ createStack, createResources, config, stage }) => ({
                createStack,
                createResources,
                config,
                stage,
                programOptions,
                ws,
              }),
              Cli,
              tap((cli) => {
                assert(cli[commandName]);
              }),
              (cli) =>
                cli[commandName]({
                  commandOptions,
                  programOptions,
                  ws,
                })
            ),
            handleError
          ),
          ({ error } = {}) =>
            pipe(
              () => uploadDirToS3(programOptions),
              sendEndCommand({ ws }),
              () => waitForDelivery(ws),
              tap.if(
                () => error,
                () => Promise.reject(error)
              )
            )()
        )()
    )();

// Runs the command line: gc [options] [command]
export const runProgram = run({
  name: "gc",
  version: pkg.version,
  options: [
    {
      flags: "-i, --infra <file>",
      description: "infrastructure default is iac.js",
    },
    {
      flags: "-c, --config <file>",
      description: "config file, default is config.js",
    },
    { flags: "-r, --resource <file>", description: "additional resource file" },
    {
      flags: "-j, --json <file>",
      description: "write result to a file in json format",
    },
    {
      flags: "-d, --workingDirectory <file>",
      description: "The working directory.",
    },
    { flags: "--noOpen", description: "Do not open diagram" },
    {
      flags: "--s3-bucket <bucket>",
      description: "The S3 bucket to store the result",
    },
    { flags: "--s3-key <key>", description: "The S3 bucket key" },
    {
      flags: "--s3-local-dir <key>",
      description: "The local directory from where to upload",
      default: "artifacts",
    },
    {
      flags: "--ws-url <websocketUrl>",
      description: "The websocket URL to send statuses",
    },
    { flags: "--ws-room <websocketRoom>", description: "The websocket room" },
    optionFilteredByGroups,
  ],
  commands: [
    {
      name: "info",
      description: "Get Information about the current project",
      options: [optionFilteredByProvider],
      run: runCommand("info"),
    },
    {
      name: "new",
      description: "Create a new project",
      options: [
        {
          flags: "-p, --profile <string>",
          description: "AWS only: The AWS profile",
          default: process.env.AWS_PROFILE,
        },
      ],
      run: ({ programOptions, commandOptions }) =>
        createProject({ programOptions })(commandOptions),
    },
    {
      name: "init",
      aliases: ["i"],
      description: "Initialise the cloud providers",
      run: runCommand("init"),
    },
    {
      name: "uninit",
      aliases: ["u"],
      description: "Un-initialise the cloud providers",
      run: runCommand("unInit"),
    },
    {
      name: "plan",
      aliases: ["p"],
      description: "Find out which resources need to be deployed or destroyed",
      options: [optionFilteredByProvider],
      run: runCommand("planQuery"),
    },
    {
      name: "price",
      description:
        "Display what all the resources cost per month, and at least, without any request",
      options: [optionFilteredByProvider],
      run: runCommand("price"),
    },
    {
      name: "run",
      aliases: ["r"],
      description: "run onDeployed or onDestroy",
      options: [
        { flags: "--onDeployed", description: "Run Post Deploy Hook" },
        {
          flags: "--onDeployedGlobal",
          description: "Run Global Post Deploy Hook",
        },
        { flags: "--onDestroyed", description: "Run Post Destroy Hook" },
        {
          flags: "--onDestroyedGlobal",
          description: "Run Global Post Destroy Hook",
        },
        optionFilteredByProvider,
      ],
      run: runCommand("planRunScript"),
    },
    {
      name: "apply",
      aliases: ["a"],
      description: "Apply the plan, a.k.a deploy the resources",
      options: [
        {
          flags: "-f, --force",
          description: "force deploy, will not prompt user",
        },
        optionFilteredByProvider,
      ],
      run: runCommand("planApply"),
    },
    {
      name: "destroy",
      aliases: ["d"],
      description: "Destroy the resources",
      options: [
        {
          flags: "-f, --force",
          description: "force destroy, will not prompt user",
        },
        optionFilteredByProvider,
        optionFilteredByTypes,
        optionExcludesByTypes,
        {
          flags: "-a, --all",
          description:
            "destroy all resources including those not managed by us",
        },
        { flags: "-n, --name <value>", description: "destroy by name" },
        { flags: "--id <value>", description: "destroy by id", isMany: true },
      ],
      run: runCommand("planDestroy"),
    },
    {
      name: "list",
      aliases: ["l"],
      description: "List the live resources",
      options: [
        {
          flags: "-j, --json <file>",
          description: "write inventory to a file in json format",
          default: "artifacts/inventory.json",
        },
        {
          flags: "--no-inventory-fetch",
          description: "do not fetch the inventory",
        },
        {
          flags: "-g, --graph",
          description:
            "create an SVG representation of the live infrastructure",
        },
        {
          flags: "--include-all",
          description:
            "include default-excluded groups (e.g. IAM) in the live diagram",
        },
        { flags: "-a, --all", description: "List also read-only resources" },
        { flags: "-n, --name <value>", description: "List by name" },
        { flags: "--id <value>", description: "List by id" },
        { flags: "-o, --our", description: "List only our managed resources" },
        {
          flags: "--default-exclude",
          description: "Exclude the default resources, i.e VPC and Subnet",
        },
        optionExcludesByTypes,
        {
          flags: "-d, --canBeDeleted",
          description:
            "display resources which can be deleted, a.k.a non default resources",
        },
        optionFilteredByProvider,
        optionFilteredByResourceGroup,
        optionFilteredByTypes,
        optionDotFileLive,
        {
          flags: "--title <value>",
          description: "diagram title",
          default: defautTitle,
        },
      ],
      run: runCommand("list"),
    },
    {
      name: "output",
      aliases: ["o"],
      description: "Output the value of a resource",
      options: [
        {
          flags: "-n, --name <value>",
          description: "resource name",
          isRequired: true,
        },
        {
          flags: "-t, --type <value>",
          description: "resource type",
          isRequired: true,
        },
        { flags: "-g, --group <value>", description: "resource group" },
        {
          flags: "-f, --field <value>",
          description: "the resource field to get",
          isRequired: true,
        },
        optionFilteredByProvider,
      ],
      run: runCommand("output"),
    },
    {
      name: "graph",
      aliases: ["gt", "g"],
      description: "Output the target resources in SVG",
      options: [
        optionDotFileTarget,
        {
          flags: "--title <value>",
          description: "diagram title",
          default: defautTitle,
        },
        optionExcludesByTypes,
        optionFilteredByProvider,
      ],
      run: runCommand("graphTarget"),
    },
    {
      name: "tree",
      aliases: ["t"],
      description: "Output the target resources as a mind map tree",
      options: [
        optionFileResourceTree,
        {
          flags: "--title <value>",
          description: "title",
          default: defautTitle,
        },
        { flags: "-f, --full", description: "display resources name" },
        optionFilteredByProvider,
      ],
      run: runCommand("graphTree"),
    },
    {
      name: "gencode",
      aliases: ["c"],
      description: "Generate infrastruture code from deployed resources",
      options: [
        optionFilteredByTypes,
        optionExcludesByTypes,
        optionFilteredByResourceGroup,
        {
          flags: "--inventory <file>",
          description: "resources inventory",
          default: "artifacts/inventory.json",
        },
        {
          flags: "--no-inventory-fetch",
          description: "do not fetch the inventory",
        },
        {
          flags: "--download",
          description: "download the assets, i.e S3 Object",
        },
        {
          flags: "-o, --outputDir <file>",
          description: "output directory",
          default: "",
        },
        {
          flags: "--outputFile <file>",
          description: "output filename",
          default: "resources",
        },
        {
          flags: "--outputEnv <file>",
          description: "default.env environment variables",
          default: "default.template.env",
        },
        {
          flags: "-m, --mapping <file>",
          description: "mapping file",
          default: "mapping.json",
        },
        { flags: "--no-prompt", description: "no prompt for saving" },
        {
          flags: "--no-other-projects",
          description: "skip the resources of the other GruCloud projects",
        },
        optionFilteredByProvider,
      ],
      run: runCommand("genCode"),
    },
  ],
});
