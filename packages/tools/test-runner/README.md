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

| Option                       | Description                                             | Default                                   |
| ---------------------------- | ------------------------------------------------------- | ----------------------------------------- |
| `-i, --input <directory>`    | the directory of the examples, or of one example        | the current directory                     |
| `-c, --command <string>`     | the command to run in each example                      | `gc plan`                                 |
| `-p, --profiles <string...>` | the AWS profiles                                        | the ones of the config file               |
| `--config <file>`            | the config file                                         | `config.json`, next to `TestRunnerApp.js` |
| `--expensive`                | run the expensive examples too, for instance RDS or MSK |                                           |
| `--timeout <minutes>`        | kill the command of an example after this time          | 120                                       |
| `--logs <directory>`         | where to write the logs                                 | `logs`, next to `TestRunnerApp.js`        |

The expensive services, and the examples which cannot run on their own, are in [exclusions.js](./exclusions.js).

## Profiles

Store your profiles in `config.json`, next to `TestRunnerApp.js`. This file is not in git:

```json
{ "profiles": ["e2e-alpha", "e2e-bravo"] }
```

`--profiles` takes precedence over this file. Without either, the profiles which start with `e2e-` are used.

The profiles are checked first, the ones which don't work are not used. When two profiles have the same account, only the first one is used.

A profile is checked again when an example fails. When it no longer works, another profile takes the example. The report lists these profiles, since the example may have left resources in their account.

To destroy what is left in the accounts of `config.json`, `pnpm run nuke` starts [gc-aws-nuke](../gc-aws-nuke/README.md) for each profile. It asks to confirm for each of them.

## Results

Each run has its own directory of logs, with one log per example and `results.json`.

The report lists the examples which failed, with the last line of their log. The exit code is 1 unless all the examples passed.

## Ctrl+C

The first Ctrl+C starts no new example, and waits for the ones which are running so that they destroy their resources. The second one kills them, and their resources stay on AWS.

## Tests

`pnpm test` runs offline, with a fake `aws` command.
