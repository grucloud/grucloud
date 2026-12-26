import {
  all,
  and,
  assign,
  filter,
  filterOut,
  flatMap,
  flatten,
  forEach,
  get,
  identity,
  isEmpty,
  map,
  not,
  pipe,
  set,
  size,
  switchCase,
  tap,
} from "riocuru";
import {
  checkWithSpinner,
  displayTable,
  findRegion,
  isWorking,
  onePerAccount,
} from "@grucloud/core/cli/providers/awsProfiles.js";
import { readProfilesFile } from "@grucloud/core/cli/providers/awsProfilesFile.js";
import { nukeTargets, toTargets } from "./nukeTargets.js";

const failWith = pipe(Error, (error) => Promise.reject(error));

// Each search starts a process of the aws CLI.
const CONCURRENCY = 8;

// The regions of the command line, or the one of the profile
const findRegions = ({ regions }) =>
  switchCase(
    () => isEmpty(regions),
    pipe(get("profile"), findRegion, (region) => [region], filterOut(isEmpty)),
    () => regions
  );

const hasNoRegion = pipe(get("regions"), isEmpty);

const NO_REGION = "no region is configured, use --regions";

const assignNoRegion = map(
  switchCase(
    and(isWorking, hasNoRegion),
    all({ profile: get("profile"), status: NO_REGION }),
    identity
  )
);

const createTargets = flatMap(pipe(set("withProfile", true), toTargets));

const displaySkipped = forEach(({ profile, status }) =>
  console.log(`Skipping ${profile}: ${status}`)
);

const failWhenSkipped = tap.if(not(isEmpty), (skipped) =>
  failWith(`${size(skipped)} AWS profiles are not done`)
);

// => { targets, skipped: [{ profile, status }] }
const selectTargets = (options) =>
  pipe(
    all([
      filterOut(isWorking),
      pipe(
        filter(isWorking),
        onePerAccount,
        map.pool(CONCURRENCY, assign({ regions: findRegions(options) }))
      ),
    ]),
    flatten,
    assignNoRegion,
    all({
      skipped: filterOut(isWorking),
      targets: pipe(filter(isWorking), createTargets),
    })
  );

// Destroys the resources of all the profiles of the config file:
// they are all listed first, and there is a single question.
// The profiles which do not work are reported, the others are still done.
// run({ targets, ...options }) lists and destroys the resources
export const nukeProfiles = ({ run = nukeTargets, ...options }) =>
  pipe(
    options,
    tap.if(get("profile"), () =>
      failWith("use either --profile or --config, not both")
    ),
    get("config"),
    readProfilesFile,
    checkWithSpinner,
    displayTable,
    selectTargets(options),
    tap(pipe(get("skipped"), displaySkipped)),
    tap.if(
      pipe(get("targets"), not(isEmpty)),
      pipe(({ targets }) => ({ ...options, targets }), run)
    ),
    get("skipped"),
    failWhenSkipped
  );
