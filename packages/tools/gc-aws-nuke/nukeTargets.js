import {
  all,
  callProp,
  get,
  map,
  objOf,
  omit,
  pipe,
  switchCase,
} from "riocuru";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { AwsProvider } from "@grucloud/provider-aws";

const createStack = ({ includeGroups, includeAllResources, awsConfig }) =>
  pipe(
    map(({ name, profile, region }) => ({
      providerFactory: AwsProvider,
      name,
      directory: name,
      createResources: () => [],
      config: () => ({
        projectName: "aws-nuke",
        region,
        includeGroups,
        includeAllResources,
        credentials: { profile },
        ...awsConfig,
      }),
    })),
    objOf("stacks")
  );

const toTarget =
  ({ profile, withProfile }) =>
  (region) => ({
    profile,
    region,
    name: switchCase(
      () => withProfile,
      `aws-${profile}-${region}`,
      `aws-${region}`
    )(),
  });

// The regions of a profile, withProfile when there are several ones: their names must differ
export const toTargets = ({ profile, regions, withProfile = false }) =>
  pipe(regions, map(toTarget({ profile, withProfile })));

// Lists the resources of all the targets, asks once to confirm, unless force is set,
// then destroys the ones which were listed. Only the targets with something to destroy are started again.
// With dryRun, it stops after the listing.
// targets: [{ name, profile, region }]
// awsConfig: added to the configuration of the provider, for the tests
export const nukeTargets = pipe(
  all({
    programOptions: omit(["force", "dryRun", "awsConfig"]),
    createStack: ({ targets, ...options }) =>
      pipe(targets, createStack(options), (stacks) => () => stacks),
    commandOptions: all({
      all: () => true,
      force: get("force"),
      dryRun: get("dryRun"),
      onlyProvidersWithPlans: () => true,
    }),
  }),
  ({ commandOptions, ...params }) =>
    pipe(params, Cli, callProp("planDestroy", { commandOptions }))
);
