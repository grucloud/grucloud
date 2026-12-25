import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  get,
  identity,
  isEmpty,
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
import { EOL } from "node:os";
import { awsExecCommand } from "@grucloud/core/cli/providers/createProjectAws.js";
import { promptOrExit } from "@grucloud/core/cli/providers/createProjectCommon.js";

// The region configured for { profile }, or undefined
export const getCurrentRegion = pipe(
  tryCatch(
    pipe(
      tap(({ profile }) => {
        assert(profile);
      }),
      ({ profile }) => `configure get region --profile ${profile}`,
      awsExecCommand(),
      callProp("replace", EOL, ""),
      when(includes("undefined"), undefined)
    ),
    () => undefined
  )
);

const confirmMoreRegion = pipe(
  tap(({ currentRegion }) => {
    assert(currentRegion);
  }),
  ({ currentRegion }) => ({
    type: "confirm",
    message: `Current region is ${currentRegion}, Choose other or additional regions ?`,
    initial: false,
  }),
  promptOrExit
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

const askRegions = ({ regionsAvailable, currentRegion }) =>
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
        selected: eq(currentRegion),
      })
    ),
    (choices) => ({
      type: "multiselect",
      message: "Select regions",
      choices,
      limit: 60,
      hint: "- Space to select. Return to submit",
    }),
    promptOrExit
  )();

const promptRegion = pipe(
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
      askRegions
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

// The regions of the command line, or the ones chosen by the user, for the profile of the options
export const selectRegions = when(
  pipe(get("regions"), isEmpty),
  assign({ regions: promptRegion })
);
