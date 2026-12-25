import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import {
  all,
  append,
  assign,
  eq,
  every,
  filter,
  filterOut,
  flatten,
  forEach,
  get,
  identity,
  isEmpty,
  map,
  or,
  pipe,
  size,
  switchCase,
  tap,
  unless,
} from "riocuru";
import {
  checkWithSpinner,
  displayTable,
  isWorking,
  onePerAccount,
} from "@grucloud/core/cli/providers/awsProfiles.js";
import { readProfilesFile } from "@grucloud/core/cli/providers/awsProfilesFile.js";
import { getCurrentRegion } from "./GcAwsNukePromptRegion.js";

const APP = path.join(import.meta.dirname, "gc-aws-nuke.js");

const DONE = "done";
const CANCELED = "canceled";
const NOT_RUN = "not run";

// The exit code when a question is canceled, see promptOrExit
const EXIT_CANCELED = 254;

const failWith = pipe(Error, (error) => Promise.reject(error));

// The command line for one profile
const toArguments = pipe(
  all([
    ({ profile }) => ["--profile", profile],
    ({ regions }) => ["--regions", ...regions],
    switchCase(pipe(get("includeGroups"), isEmpty), [], ({ includeGroups }) => [
      "--includeGroups",
      ...includeGroups,
    ]),
    switchCase(get("includeAllResources"), ["--includeAllResources"], []),
    switchCase(get("force"), ["--force"], []),
  ]),
  flatten
);

// Each profile has its own process: nothing is shared between the accounts.
const waitForClose = (child) => once(child, "close");

const startNuke = pipe(
  (args) => spawn(process.execPath, [APP, ...args], { stdio: "inherit" }),
  waitForClose,
  ([code, signal]) => ({ code, signal })
);

const toStatus = switchCase(
  eq(get("code"), 0),
  DONE,
  or(get("signal"), eq(get("code"), EXIT_CANCELED)),
  CANCELED,
  ({ code }) => `failed with the exit code ${code}`
);

// The regions of the command line, or the one configured for the profile
const findRegions = switchCase(
  pipe(get("regions"), isEmpty),
  pipe(getCurrentRegion, (region) => [region], filterOut(isEmpty)),
  get("regions")
);

const nukeProfile = (run) =>
  pipe(
    assign({ regions: findRegions }),
    switchCase(
      pipe(get("regions"), isEmpty),
      "no region is configured, use --regions",
      pipe(
        tap(({ profile, regions }) => {
          console.log(`\nProfile ${profile}, ${regions.join(" ")}`);
        }),
        toArguments,
        run,
        toStatus
      )
    )
  );

// One after the other, until one is canceled
const nukeAll = ({ profiles, options, run }) =>
  pipe({ isCanceled: false }, (state) =>
    pipe(
      profiles,
      map.series(({ profile }) =>
        pipe(
          { ...options, profile },
          switchCase(() => state.isCanceled, NOT_RUN, nukeProfile(run)),
          tap.if(eq(CANCELED), () => {
            state.isCanceled = true;
          }),
          (status) => ({ profile, status })
        )
      )
    )
  );

const displayResults = pipe(
  tap(() => console.log("")),
  forEach(({ profile, status }) => console.log(`${profile}: ${status}`))
);

const isDone = eq(get("status"), DONE);

const failUnlessDone = unless(
  every(isDone),
  pipe(
    filterOut(isDone),
    size,
    String,
    append(" AWS profiles are not done"),
    failWith
  )
);

// Destroys the resources of all the profiles of the config file.
// The profiles which do not work are reported, the others are still done.
// run(args) starts gc-aws-nuke with these arguments => { code, signal }
export const nukeProfiles = ({ run = startNuke, ...options }) =>
  pipe(
    options,
    tap.if(get("profile"), () =>
      failWith("use either --profile or --config, not both")
    ),
    get("config"),
    readProfilesFile,
    checkWithSpinner,
    displayTable,
    all([
      filterOut(isWorking),
      pipe(
        filter(isWorking),
        onePerAccount,
        all({ profiles: identity, options: () => options, run: () => run }),
        nukeAll
      ),
    ]),
    flatten,
    tap(displayResults),
    failUnlessDone
  );
