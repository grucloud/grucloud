# GruCloud Test Runner

Runs a command in many examples, on several AWS accounts at the same time. Each AWS profile takes the next example when it is done with the previous one.

```sh
# gc plan in all the examples
node TestRunnerApp.js -i ../../../examples/aws

# The full test of the API Gateway examples: deploys, updates, then destroys them
node TestRunnerApp.js -i ../../../examples/aws/APIGateway -c "npm t"

# One example, on one account
node TestRunnerApp.js -i ../../../examples/aws/Lambda/lambda-ssm-parameter -c "npm t" -p my-profile
```

`npm t` creates real resources, and destroys the ones which are in the way: use accounts which only serve for the tests.

## Options

| Option                       | Description                                             | Default                                                    |
| ---------------------------- | ------------------------------------------------------- | ---------------------------------------------------------- |
| `-i, --input <directory>`    | the directory of the examples, or of one example        | the services of the config file, or the current directory  |
| `-s, --services <string...>` | only the examples of these services                     | the ones of the config file, without `--input`             |
| `-c, --command <string>`     | the command to run in each example                      | `gc plan`                                                  |
| `-p, --profiles <string...>` | the AWS profiles                                        | the ones of the config file                                |
| `--emulator <ports...>`      | run on the AWS Emulators of these ports, instead of AWS |                                                            |
| `--config <file>`            | the config file                                         | `config.json`, or `config.emulator.json` with `--emulator` |
| `--expensive`                | run the expensive examples too, for instance RDS or MSK |                                                            |
| `--timeout <minutes>`        | kill the command of an example after this time          | 120                                                        |
| `--no-cleanup`               | keep the resources of the examples whose tests fail     |                                                            |
| `--logs <directory>`         | where to write the logs                                 | `logs`, next to `TestRunnerApp.js`                         |

The expensive services, and the examples which cannot run on their own, are in [exclusions.js](./exclusions.js).

## Services

List the services to test in `config.json`, and run the tests without `--input`:

```json
{ "profiles": ["e2e-alpha", "e2e-bravo"], "services": ["EC2", "IAM", "S3"] }
```

```sh
node TestRunnerApp.js -c "npm t"

# Other services, for once
node TestRunnerApp.js -c "npm t" --services Lambda ECS
```

They are the names of the directories of [examples/aws](../../../examples/aws). An expensive service which is listed is run, no need for `--expensive`. With `--input`, the services of the config file are ignored.

## Excluded examples

The examples of `exclude` are not run. They are directories of [examples/aws](../../../examples/aws), of one example or of several:

```json
{
  "services": ["EC2", "RDS"],
  "exclude": ["EC2/Subnet/subnet-ipv6", "EC2/LaunchTemplate"]
}
```

The list also applies with `--input` and `--services`. To run an excluded example, ask for it: `--input ../../../examples/aws/EC2/Subnet/subnet-ipv6`, or `--services EC2/Subnet/subnet-ipv6`. The runner stops when an excluded directory does not exist, because the example was renamed for instance.

[config.emulator.json](./config.emulator.json) excludes the examples which cannot work on the AWS Emulator.

## Profiles

Store your profiles in `config.json`, next to `TestRunnerApp.js`. This file is not in git:

```json
{ "profiles": ["e2e-alpha", "e2e-bravo"] }
```

`--profiles` takes precedence over this file. Without either, the profiles which start with `e2e-` are used.

The runner sets `AWS_PROFILE`, which gc uses unless `config.js` names a profile in `credentials`. `GRUCLOUD_ROLE_WEB_IDENTITY_ARN` is ignored, also when it is in the `default.env` of the example: gc would use this role instead of the profile.

The profiles are checked first, the ones which don't work are not used. When two profiles have the same account, only the first one is used.

A profile is checked again when an example fails. When it no longer works, another profile takes the example. The report lists these profiles, since the example may have left resources in their account.

To destroy what is left in the accounts of `config.json`, `pnpm run nuke` starts [gc-aws-nuke](../gc-aws-nuke/README.md) for all of them. It lists the resources of all the accounts, and asks once to confirm.

## AWS Emulator

`--emulator` runs the examples on the [AWS Emulator](https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html), on this computer, instead of AWS. [emulator.sh](../../providers/aws/scripts/emulator/emulator.sh) starts it with Docker, on port 9297 by default:

```sh
../../providers/aws/scripts/emulator/emulator.sh start
node TestRunnerApp.js -c "npm t" --services IAM SQS --emulator 9297

# The resources are lost
../../providers/aws/scripts/emulator/emulator.sh stop
```

Without `--services`, the services are the ones of `config.emulator.json`, next to `TestRunnerApp.js`. It has no profiles, and is in git, unlike `config.json`:

```json
{ "services": ["IAM", "SQS", "StepFunctions"] }
```

```sh
node TestRunnerApp.js -c "npm t" --emulator 9297
```

Without this file, the services of `config.json` are used.

No profile and no AWS account is used: the examples only get the credentials of the emulator, from `~/.aws/emulator/<port>`. The runner stops when an emulator does not answer.

An emulator has a single account, so it runs one example at a time. Start several of them, each on its own port, to run more: `emulator.sh start 9298`, then `--emulator 9297 9298`. Each one may use 2 GB of memory.

The emulator does not support all the operations of AWS: it answers `501 NotImplemented` to the other ones. An example which fails on the emulator may work on AWS. The known differences are listed in [The AWS Emulator compared to AWS](../../providers/aws/scripts/emulator/README.md), and the examples which fail because of them are in `exclude`, in `config.emulator.json`. The examples whose `config.js` names a profile in `credentials` fail, since the emulator does not have this profile.

## Results

Each run has its own directory of logs, with one log per example and `results.json`.

The report lists the examples which failed, with the last line of their log. The exit code is 1 when an example failed or was not run.

An example is `skipped` when its tests ran nothing, because of `describe.skip` for instance.

## Cleanup

When the tests of an example fail, or are killed after the timeout, the runner destroys its resources with `gc destroy -f`, in the same account. The report says whether it worked, and the output is in `<example>.cleanup.log`, next to the log of the example.

This is only done when the command is the tests, such as `npm t`, since they destroy the resources too. After any other command, `gc plan` for instance, nothing is destroyed. Use `--no-cleanup` to look at the resources of an example which failed.

What `gc destroy` does not delete, such as the ACM certificates, stays in the account. So does everything when the keys of the profile have expired.

## Ctrl+C

1. The first Ctrl+C starts no new example, and waits for the ones which are running: they destroy their resources at the end.
2. The second one kills them, and destroys their resources.
3. The third one stops at once: the resources which are left stay on AWS.

## Tests

`pnpm test` runs offline, with a fake `aws` command.
