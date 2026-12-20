import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  get,
  identity,
  includes,
  map,
  pipe,
  pluck,
  set,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import prompts from "prompts";
import { EOL } from "node:os";
import { awsExecCommand } from "@grucloud/core/cli/providers/createProjectAws.js";

const getCurrentRegion = pipe(
  tryCatch(
    pipe(
      tap(({ profile }) => {
        assert(profile);
      }),
      ({ profile }) => `configure get region --profile ${profile}`,
      awsExecCommand(),
      callProp("replace", EOL, ""),
      when(includes("undefined"), () => undefined)
    ),
    () => undefined
  )
);

const promptOnCancel = (prompt) => {
  console.log("Canceled, quit now");
  process.exit(-2);
};

const confirmMoreRegion = pipe(
  tap(({ currentRegion }) => {
    assert(currentRegion);
  }),
  ({ currentRegion }) => ({
    type: "confirm",
    name: "moreRegions",
    message: `Current region is ${currentRegion}, Choose other or additional regions ?`,
    initial: false,
  }),
  (question) => prompts(question, { onCancel: promptOnCancel }),
  get("moreRegions")
);

const describeRegions = pipe(
  tap(({ profile }) => {
    assert(profile);
  }),
  ({ profile }) =>
    `ec2 describe-regions --region us-east-1 --profile ${profile}`,
  awsExecCommand(),
  get("Regions"),
  pluck("RegionName"),
  callProp("sort", (a, b) => a.localeCompare(b))
);

const selectRegions = ({ regionsAvailable, currentRegion }) =>
  pipe(
    tap((params) => {
      assert(regionsAvailable);
    }),
    () => regionsAvailable,
    map(
      all({
        title: identity,
        description: identity,
        value: identity,
        selected: eq(identity, currentRegion),
      })
    ),
    (choices) => ({
      type: "autocompleteMultiselect",
      name: "regions",
      message: "Select regions",
      choices,
      optionsPerPage: 60,
      hint: "- Space to select. Return to submit",
    }),
    (question) => prompts(question, { onCancel: promptOnCancel }),

    get("regions")
  )();

export const promptRegion = pipe(
  defaultsDeep({ profile: "default" }),
  assign({
    currentRegion: getCurrentRegion,
  }),
  switchCase(
    get("currentRegion"),
    pipe(
      assign({
        moreRegions: confirmMoreRegion,
      })
    ),
    pipe(set("moreRegions", true))
  ),
  switchCase(
    get("moreRegions"),
    // Select more regions
    pipe(
      assign({
        regionsAvailable: describeRegions,
      }),
      selectRegions
    ),
    // Just choose the configured region
    pipe(
      tap(({ currentRegion }) => {
        assert(currentRegion);
      }),
      pipe(({ currentRegion }) => [currentRegion])
    )
  )
);
