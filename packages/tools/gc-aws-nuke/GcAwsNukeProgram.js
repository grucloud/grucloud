// The command line: gc-aws-nuke [options] [command]
// commands: { listGroups, listProfiles, destroyResources }
export const createProgram = ({ version = "1.0.test", commands }) => ({
  name: "gc-aws-nuke",
  version,
  options: [
    {
      flags: "-p, --profile <string>",
      description:
        "the AWS profile, asked when there are several (without a terminal: default)",
    },
    {
      flags: "--config <file>",
      description:
        "destroy the resources of all the AWS profiles of this JSON file, listed together first",
    },
    {
      flags: "-f, --force",
      description: "do not ask to confirm before destroying",
    },
    {
      flags: "--dry-run",
      description:
        "only list the resources which would be destroyed, even with --force",
    },
    {
      flags: "-r, --regions <string...>",
      description: "regions, for instance us-east-1",
    },
    {
      flags: "-a, --includeAllResources",
      description: "Destroy all known services",
    },
    {
      flags: "--includeGroups <string...>",
      description:
        "include only the group of services, for instance EC2, RDS, ECS, SSM",
    },
  ],
  commands: [
    {
      name: "groups",
      aliases: ["g"],
      description: "List the group of services",
      options: [
        {
          flags: "--all",
          description: "Display all known group of services",
        },
      ],
      run: commands.listGroups,
    },
    {
      name: "profiles",
      aliases: ["p"],
      description: "List the AWS profiles, and check that their keys work",
      run: commands.listProfiles,
    },
    {
      name: "nuke",
      description: "Destroy the resources",
      run: commands.destroyResources,
    },
  ],
  defaultCommand: "nuke",
});
