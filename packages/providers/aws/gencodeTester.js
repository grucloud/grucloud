import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { all, assign, get, identity, map, pipe, tap } from "riocuru";
import { generatorMain } from "@grucloud/core/generatorUtils.js";

// Runs gencode offline, for the tests

const PREFIX = path.join(tmpdir(), "gc-gencode-");

const createProvider = ({ spec, targets = [] }) => ({
  name: "aws",
  directory: "",
  getSpecs: () => [spec],
  getTargetResources: () => targets,
});

const toResource = (spec) =>
  all({
    name: spec.findName({}),
    id: spec.findId({}),
    uri: spec.findId({}),
    group: () => spec.group,
    type: () => spec.type,
    groupType: () => spec.groupType,
    providerName: () => "aws",
    managedByUs: () => true,
    dependencies: () => [],
    live: identity,
  });

const toInventory = ({ spec, lives }) =>
  pipe(
    lives,
    map(toResource(spec)),
    (resources) => ({
      result: { lives: { results: [{ results: [{ resources }] }] } },
    }),
    JSON.stringify
  );

const writeInventory = ({ directory, inventory }) =>
  writeFile(path.join(directory, "inventory.json"), inventory);

const generate = ({ directory, spec, targets }) =>
  generatorMain({
    providers: [createProvider({ spec, targets })],
    providerName: "aws",
    providerType: "aws",
    providerConfig: {
      region: "us-east-1",
      accountId: () => "123456789012",
      filterTags: () => true,
      transformResourceName: () => identity,
      transformResource: () => identity,
    },
    programOptions: { workingDirectory: directory },
    commandOptions: {
      inventory: "inventory.json",
      mapping: "mapping.json",
      outputDir: "",
      outputFile: "resources",
      outputEnv: "default.template.env",
      prompt: false,
    },
  });

export const createDirectory = () => mkdtemp(PREFIX);

// Generates resources.js and default.template.env from the lives of one type.
// { spec, lives, directory, targets } => the directory
// directory: a new one by default
// targets: the resources of the existing resources.js, [{ groupType, name, properties }]
export const generateCode = pipe(
  assign({
    directory: ({ directory }) => directory ?? createDirectory(),
    inventory: toInventory,
  }),
  tap(writeInventory),
  tap(generate),
  get("directory")
);
