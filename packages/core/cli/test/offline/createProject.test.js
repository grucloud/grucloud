import assert from "node:assert/strict";
import {
  chmod,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, beforeEach, describe, it } from "node:test";
import { applyTo, callProp, map, pipe, tap } from "riocuru";
import { injectAnswers } from "@grucloud/prompts";
import { createProject } from "../../createProject.js";

const PREFIX = path.join(tmpdir(), "gc-new-");

// What npm install downloads: a provider which only creates the config
const PROVIDER = `export const createProjectAws = () => ({ profile, projectName }) => ({
  profile, projectName, dirs: { destination: process.env.GC_NEW_DESTINATION }, config: "downloaded " + profile,
});`;

const NPM = `#!/bin/sh
[ "$1" = install ] || exit 1
directory=node_modules/@grucloud/provider-aws
mkdir -p $directory
echo '{ "type": "module" }' > $directory/package.json
[ -z "$GC_NEW_OLD" ] && cp "$GC_NEW_PROVIDER" $directory/createProjectAws.js
exit 0
`;

const { PATH } = process.env;

const context = {};

const inDirectory = (name) => path.join(context.directory, name);

const useDirectory = (directory) => {
  context.directory = directory;
  process.env.PATH = `${directory}/bin:${PATH}`;
  process.env.GC_NEW_PROVIDER = inDirectory("provider.js");
};

const readProject = (name) => (file) =>
  readFile(inDirectory(path.join(name, file)), "utf8");

const match = (expected) => (actual) => assert.match(actual, expected);

const prepare = ({ name }) => {
  process.env.GC_NEW_DESTINATION = inDirectory(name);
  injectAnswers(["aws", name]);
};

const newProject = pipe(
  tap(prepare),
  ({ repo = "none" }) => ({
    programOptions: { workingDirectory: context.directory },
    repoProviders: inDirectory(repo),
  }),
  createProject,
  applyTo({ profile: "dev" })
);

describe("createProject", () => {
  before(() => pipe(PREFIX, mkdtemp, useDirectory));
  before(() => mkdir(inDirectory("bin")));
  before(() => mkdir(inDirectory("repo/aws"), { recursive: true }));
  before(() => writeFile(inDirectory("provider.js"), PROVIDER));
  before(() =>
    writeFile(
      inDirectory("repo/aws/createProjectAws.js"),
      PROVIDER.replace("downloaded", "repo")
    )
  );
  before(() => writeFile(inDirectory("bin/npm"), NPM));
  before(() => chmod(inDirectory("bin/npm"), 0o755));

  beforeEach(() => {
    delete process.env.GC_NEW_OLD;
  });

  after(() => {
    process.env.PATH = PATH;
  });
  after(() => rm(context.directory, { recursive: true, force: true }));

  it("creates the project with the provider which npm installs", () =>
    pipe(
      { name: "my-project" },
      newProject,
      () => "config.js",
      readProject("my-project"),
      match(/^downloaded dev$/)
    ));

  it("writes the other files of the project", () =>
    pipe(
      { name: "my-files" },
      newProject,
      () => ["package.json", ".gitignore"],
      map((file) => readProject("my-files")(file)),
      callProp("join", "\n"),
      match(/"name": "my-files"[^]*"@grucloud\/provider-aws"[^]*\*\.env/)
    ));

  it("uses the provider of the repo when gc runs from it", () =>
    pipe(
      { name: "in-repo", repo: "repo" },
      newProject,
      () => "config.js",
      readProject("in-repo"),
      match(/^repo dev$/)
    ));

  it("asks for a more recent provider when it cannot create a project", () =>
    assert.rejects(
      pipe(
        { name: "old" },
        tap(() => {
          process.env.GC_NEW_OLD = "true";
        }),
        newProject
      ),
      {
        message:
          "@grucloud/provider-aws has no createProjectAws.js, a more recent version is required",
      }
    ));
});
