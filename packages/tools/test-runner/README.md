# GruCloud Test Runner

Runs a command in many examples, on several AWS accounts at the same time. Each AWS profile takes the next example when it is done with the previous one.

```sh
# gc plan in the examples which cost nothing
node TestRunnerApp.js -i ../../../examples/aws

# The full test of the API Gateway examples: deploys, updates, then destroys them
node TestRunnerApp.js -i ../../../examples/aws/APIGateway -c "npm t"

# One example, on one account
node TestRunnerApp.js -i ../../../examples/aws/Lambda/lambda-ssm-parameter -c "npm t" -p my-profile
```

`npm t` creates real resources, and destroys the ones which are in the way: use accounts which only serve for the tests.

## Options

| Option                       | Description                                                    | Default                                                    |
| ---------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| `-i, --input <directory>`    | the directory of the examples, or of one example               | the services of the config file, or all of examples/aws    |
| `-s, --services <string...>` | only the examples of these services                            | the ones of the config file, without `--input`             |
| `-c, --command <string>`     | the command to run in each example                             | `gc plan`                                                  |
| `-p, --profiles <string...>` | the AWS profiles                                               | the ones of the config file                                |
| `--emulator <ports...>`      | run on AWS Emulators on these ports, or `auto`, instead of AWS |                                                            |
| `--config <file>`            | the config file                                                | `config.json`, or `config.emulator.json` with `--emulator` |
| `--paid`                     | run the examples which are not free too, see below             | always with `--emulator`                                   |
| `--expensive`                | run all the examples, also the expensive ones such as RDS      | always with `--emulator`                                   |
| `--timeout <minutes>`        | kill the command of an example after this time                 | 120, or 3 with `--emulator`                                |
| `--no-cleanup`               | keep the resources of the examples whose tests fail            |                                                            |
| `--failed`                   | only run the examples which failed in the previous run         |                                                            |
| `--logs <directory>`         | where to write the logs                                        | `logs`, next to `TestRunnerApp.js`                         |

The expensive services, and the examples which cannot run on their own, are in [exclusions.js](./exclusions.js).

## Free examples

On the AWS accounts, only the examples whose resources are all known to be free are run, according to `gc price`. The emulator costs nothing, so it runs all of them.

```sh
# The free ones of the services of config.json
pnpm run aws

# The free ones of all of examples/aws
pnpm run aws:free

# The paid ones too, except the expensive services
pnpm run aws:paid

# All the ones of a service, whatever they cost
node TestRunnerApp.js -c "npm t" --paid --services RDS
```

- An example with a resource whose price is not known is skipped. Declare the price, or `cost: cost.free`, in the definition of the resource to run it: see [Prices](../../providers/aws/README.md#prices).
- The updates of the tests, `test/resourcesUpdate1.js` for instance, must be free too.
- The traffic and the requests are not counted, nor what the hooks of an example create.
- It also applies to `--input`, `--services` and `--failed`: to run again a paid example which failed, add `--paid`.

Finding the free ones of all the examples takes about 30 seconds.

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

They are the names of the directories of [examples/aws](../../../examples/aws). An expensive service which is listed is run with `--paid`, no need for `--expensive`. With `--input`, the services of the config file are ignored. Without `services` nor `--input`, all the examples of `examples/aws` are run, except the expensive ones with `--paid`.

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

`--emulator` runs the examples on the [AWS Emulator](https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html), on this computer, instead of AWS. Give the ports to use, there is one emulator per port:

```sh
node TestRunnerApp.js -c "npm t" --services IAM SQS --emulator 9297

# As many emulators as the memory of Docker allows, 8 at most
node TestRunnerApp.js -c "npm t" --emulator auto

# The same
pnpm run emulator
```

With `auto`, there is at most one emulator per example to run, and per processor of this computer. The ports start at 9297.

The runner starts the emulators which do not run, with Docker, and stops them at the end: their resources are lost. An emulator which already runs is used, and is not stopped. `--no-cleanup` keeps all of them.

An emulator is used by one run at a time: two of them would destroy each other's resources, and the first one to end would stop the emulators of the other. A run stops immediately when another one, the one of a `git push` for instance, uses one of its emulators.

To start and stop them yourself, use [emulator.js](./emulator/emulator.js):

```sh
./emulator/emulator.js start 9297 9298
./emulator/emulator.js stop 9297 9298
```

Without `--services`, the services are the ones of `config.emulator.json`, next to `TestRunnerApp.js`. It has no profiles, and is in git, unlike `config.json`:

```json
{ "services": ["IAM", "SQS", "StepFunctions"] }
```

```sh
node TestRunnerApp.js -c "npm t" --emulator 9297
```

Without `services` in this file, all the examples of [examples/aws](../../../examples/aws) are run, even the expensive ones. Without this file, the services of `config.json` are used.

No profile and no AWS account is used: the examples only get the credentials of the emulator, from `~/.aws/emulator/<port>`. The runner stops when an emulator does not start.

When the cleanup of an example fails, the runner replaces its emulator by a new one: the resources which are left would make the next examples fail. An emulator that the runner did not start is not replaced.

An emulator has a single account, so it runs one example at a time: use several of them to run more.

When the emulators are stopped, the memory that they used at most is displayed, to know if there is room for more of them:

```
Memory used at most: 9297 412 MiB, 9298 398 MiB. Together 810 MiB, of the 5911 MiB of Docker
```

An emulator uses about 400 MB of memory when four of them share the examples, 1 GB when it runs them all, and cannot use more than 2 GB. The virtual machine of Docker needs 2 GB, and half a GB for each emulator: 4 GB for four of them, 5 GB for six, 6 GB for eight. When colima is stopped, it is started with this memory. When it already runs with less, nothing is started: restart it with `colima stop && colima start --memory 6`, which stops all its containers.

With colima, use its `grpc` port forwarder: `colima stop && colima start --port-forwarder grpc`. The default one, `ssh`, drops connections when several emulators run. With eight emulators, all the examples took 13 minutes with `ssh`, with 2452 dropped connections, and 8 minutes with `grpc`, with none. colima calls `grpc` experimental: `--port-forwarder ssh` goes back to the default. colima remembers the choice for its next starts.

The emulator does not support all the operations of AWS: it answers `501 NotImplemented` to the other ones. An example which fails on the emulator may work on AWS. The known differences are listed in [The AWS Emulator compared to AWS](./emulator/README.md), and the examples which fail because of them are in `exclude`, in `config.emulator.json`. The examples whose `config.js` names a profile in `credentials` fail, since the emulator does not have this profile.

## Before a push, and before a release

The git hook [pre-push](../../../.githooks/pre-push) runs [prePush.js](./prePush.js). When the push changes the provider of AWS or `packages/core`, it runs these examples on the emulator:

| What changes                                                       | Examples                                 |
| ------------------------------------------------------------------ | ---------------------------------------- |
| a service, `packages/providers/aws/SQS` for instance               | the ones of this service, `examples/aws/SQS` |
| `packages/core`, or a file directly in `packages/providers/aws`    | the ones of `IAM`, `S3`, `SNS` and `SQS` |
| only tests, documentation, or anything else                        | none                                     |

- The push stops when an example fails. `git push --no-verify` skips the hook.
- When Docker does not run, or when an emulator already runs, the hook shows a warning and the push goes on.
- The examples run with the files of the working directory, also the ones which are not committed.
- The logs are in `logs/pre-push`.

`pnpm install`, at the root of the repository, sets the hook up, with `git config core.hooksPath .githooks`. It does nothing when the packages are already up to date: run `pnpm run prepare` once.

`pnpm release` runs all the examples on the emulator, after the other tests and before the version is changed. It needs Docker: colima is started when it is stopped, and the release stops when Docker does not answer.

## Results

Each run has its own directory of logs, with one log per example, `results.json`, and `durations.json`: the time of each example, the slowest first.

The report lists the examples which failed, with the first error of `gc` in their log, or its last line, then the number of examples and the duration of the run. The exit code is 1 when an example failed or was not run.

An example is `skipped` when its tests ran nothing, because of `describe.skip` for instance. The report only counts them: their names are in `results.json`.

## Cleanup

When the tests of an example fail, or are killed after the timeout, the runner destroys its resources with `gc destroy -f`, in the same account. The report says whether it worked, and the output is in `<example>.cleanup.log`, next to the log of the example.

This is only done when the command is the tests, such as `npm t`, since they destroy the resources too. After any other command, `gc plan` for instance, nothing is destroyed. Use `--no-cleanup` to look at the resources of an example which failed.

What `gc destroy` does not delete, such as the ACM certificates, stays in the account. So does everything when the keys of the profile have expired.

## Ctrl+C

1. The first Ctrl+C starts no new example, and waits for the ones which are running: they destroy their resources at the end.
2. The second one kills them, and destroys their resources.
3. The third one stops at once: the resources which are left stay on AWS.

The emulators that the runner started are stopped in all cases, also when Ctrl+C comes while they start.

## Tests

`pnpm test` runs offline, with a fake `aws` command.
