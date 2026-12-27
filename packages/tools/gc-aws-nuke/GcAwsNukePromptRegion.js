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
  map,
  pipe,
  pluck,
  set,
  switchCase,
  tap,
  when,
} from "riocuru";
import { findProfileRegion } from "@grucloud/provider-aws/awsClients.js";
import { describeRegions } from "@grucloud/provider-aws/createProjectAws.js";
import { promptOrExit } from "@grucloud/core/cli/providers/createProjectCommon.js";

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

const listRegions = pipe(
  tap(({ profile }) => {
    assert(profile);
  }),
  all({ profile: get("profile"), regionMain: "us-east-1" }),
  describeRegions,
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
    currentRegion: findProfileRegion,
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
        regionsAvailable: listRegions,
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
