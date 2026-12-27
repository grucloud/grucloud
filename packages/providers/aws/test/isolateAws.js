import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, beforeEach } from "node:test";
import { filter, forEach, keys, pipe, tap } from "riocuru";

const PREFIX = path.join(tmpdir(), "gc-aws-");

const isAwsVariable = (name) => /^(AWS_|LOCALSTACK$|HOME$)/.test(name);

export const removeVariables = forEach((name) => delete process.env[name]);

const awsVariables = () =>
  pipe(
    process.env,
    Object.entries,
    filter(([name]) => isAwsVariable(name)),
    Object.fromEntries
  );

const setVariable = ([name, value]) => {
  process.env[name] = value;
};

// Only these variables of AWS, instead of the current ones
const useVariables = (variables) =>
  pipe(
    {},
    awsVariables,
    keys,
    removeVariables,
    () => Object.entries(variables),
    forEach(setVariable)
  );

const context = {};

const saveContext = () => {
  context.variables = awsVariables();
  context.fetch = globalThis.fetch;
};

const saveDirectory = (directory) => {
  context.directory = directory;
};

const inDirectory = (name) => path.join(context.directory, name);

const useDirectory = (directory) =>
  useVariables({
    HOME: directory,
    AWS_CONFIG_FILE: inDirectory("config"),
    AWS_SHARED_CREDENTIALS_FILE: inDirectory("credentials"),
  });

// For the tests of a describe: only these files and this fetch, never the files, the keys
// nor the network of the person who runs them. The other tests may run in the same process.
export const isolateAws = ({ config, credentials, fetch }) => {
  before(saveContext);
  before(() => pipe(PREFIX, mkdtemp, tap(saveDirectory), useDirectory));
  before(() => {
    globalThis.fetch = fetch;
  });
  beforeEach(() => writeFile(inDirectory("config"), config));
  beforeEach(() => writeFile(inDirectory("credentials"), credentials));

  after(() => {
    globalThis.fetch = context.fetch;
  });
  after(() => useVariables(context.variables));
  // Only the directory which mkdtemp has created
  after(() => rm(context.directory, { recursive: true }));
};
