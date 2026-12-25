import {
  assign,
  callProp,
  get,
  objOf,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import { AwsProvider } from "@grucloud/provider-aws";
import {
  isAwsPresent,
  isAuthenticated,
} from "@grucloud/core/cli/providers/createProjectAws.js";

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = require("./package.json");

import { run } from "@grucloud/commander";
import { createProgram } from "./GcAwsNukeProgram.js";
import { selectRegions } from "./GcAwsNukePromptRegion.js";
import { displayProfiles, selectProfile } from "./awsProfiles.js";
import { nukeProfiles } from "./nukeProfiles.js";
import { nukeTargets, toTargets } from "./nukeTargets.js";
import { getContactInformation } from "./GcAwsNukeContactInformation.js";

const nukeProfile = ({ programOptions }) =>
  pipe(
    () => ({ options: programOptions }),
    assign({
      options: pipe(get("options"), assign({ profile: selectProfile })),
    }),
    assign({
      sts: pipe(get("options"), isAuthenticated),
    }),
    when(
      get("sts.error"),
      pipe(get("sts.error"), Error, (err) => Promise.reject(err))
    ),
    assign({
      account: pipe(get("options"), getContactInformation),
    }),
    assign({ options: pipe(get("options"), selectRegions) }),
    get("options"),
    assign({ targets: toTargets }),
    nukeTargets
  )();

const commands = {
  destroyResources: pipe(
    tap(isAwsPresent),
    switchCase(
      get("programOptions.config"),
      pipe(get("programOptions"), nukeProfiles),
      nukeProfile
    )
  ),
  listProfiles: () => pipe({}, isAwsPresent, displayProfiles),
  listGroups: ({ commandOptions }) =>
    pipe(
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
      })
    )(),
};

export const GcAwsNuke = ({ argv }) =>
  pipe(
    tryCatch(
      pipe(
        () => ({ version: pkg.version, commands }),
        createProgram,
        (program) => run(program)(argv)
      ),
      objOf("error")
    )
  )();
