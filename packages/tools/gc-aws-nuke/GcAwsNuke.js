import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, tryCatch, map, assign, get, set } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, when, isEmpty } = rubicoX;
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { AwsProvider } from "@grucloud/provider-aws";
import {
  isAwsPresent,
  isAuthenticated,
} from "@grucloud/core/cli/providers/createProjectAws.js";

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = require("./package.json");

import { createProgram } from "./GcAwsNukeProgram.js";
import { promptRegion } from "./GcAwsNukePromptRegion.js";
import { getContactInformation } from "./GcAwsNukeContactInformation.js";

const createStack = ({
  regions,
  includeGroups,
  profile = "default",
  includeAllResources,
}) =>
  pipe([
    tap(() => {
      assert(regions);
    }),
    () => regions,
    map((region) =>
      pipe([
        () => ({
          providerFactory: AwsProvider,
          name: `aws-${region}`,
          directory: `aws-${region}`,
          createResources: () => [],
          config: () => ({
            projectName: "aws-nuke",
            region,
            includeGroups,
            includeAllResources,
            credentials: { profile },
          }),
        }),
      ])()
    ),
    (stacks) => ({ stacks }),
  ]);

const commands = {
  destroyResources: ({ program, commandOptions }) =>
    tryCatch(
      pipe([
        tap(() => {
          assert(program);
        }),
        () => ({ options: program.opts() }),
        isAwsPresent,
        assign({
          sts: pipe([get("options"), isAuthenticated]),
        }),
        when(get("sts.error"), ({ sts }) => {
          throw Error(sts.error);
        }),
        assign({
          account: pipe([get("options"), getContactInformation]),
        }),
        when(
          pipe([get("options.regions"), isEmpty]),
          set("options.regions", pipe([promptRegion]))
        ),
        ({ options }) => ({
          commandOptions,
          programOptions: options,
          createStack: createStack(options),
        }),
        Cli,
        callProp("planDestroy", { commandOptions: { all: true } }),
      ]),
      (error) => {
        throw error;
      }
    )(),
  //
  listGroups: ({ program, commandOptions = {} }) =>
    pipe([
      () => ({
        config: () => ({
          region: "us-east-1",
          includeAllResources: commandOptions.all,
        }),
      }),
      AwsProvider,
      callProp("servicesList", {}),
      tap((content) => {
        console.log(content);
      }),
    ])(),
};

export const GcAwsNuke = ({ argv }) =>
  pipe([
    tryCatch(
      pipe([
        () => ({ version: pkg.version, argv, commands }),
        createProgram,
        callProp("parseAsync", argv),
        tap((params) => {
          assert(true);
        }),
      ]),
      (error) => {
        return { error };
      }
    ),
  ])();
