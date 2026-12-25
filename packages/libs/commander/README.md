# @grucloud/commander

Read the options and the commands of a command line, written with [riocuru](https://www.npmjs.com/package/riocuru).

A program is described by data, and `run(program)(argv)` runs the command that the arguments ask for:

```js
import { run } from "@grucloud/commander";

const program = {
  name: "gc",
  version: "1.0.0",
  options: [{ flags: "-i, --infra <file>", description: "infrastructure" }],
  commands: [
    {
      name: "destroy",
      aliases: ["d"],
      description: "Destroy the resources",
      options: [
        { flags: "-f, --force", description: "do not ask" },
        { flags: "-t, --types <type>", description: "types", isMany: true },
      ],
      run: ({ programOptions, commandOptions }) =>
        console.log(programOptions, commandOptions),
    },
  ],
};

run(program)(process.argv);
// gc destroy -f --types vpc --types ec2 -i iac.js
// { infra: 'iac.js' } { force: true, types: [ 'vpc', 'ec2' ] }
```

`run` returns `{ command, programOptions, commandOptions }`, or its promise when the command is asynchronous. The help, the version and the errors in the arguments are written, then end the process, with the code 1 for an error.

`parse(program)(argv)` only reads the arguments. It returns the same fields and the function `run` of the command, or `{ output }` for the help and the version, or `{ error }`.

## Options

| Flags                   | Value                                                  |
| ----------------------- | ------------------------------------------------------ |
| `-f, --force`           | `force: true`                                          |
| `--no-prompt`           | `prompt: false`, and `true` without the option         |
| `-i, --infra <file>`    | `infra`: a text. `-iiac.js` and `--infra=iac.js` work  |
| `--regions <region...>` | `regions`: the array of every value to the next option |

- `default`: the value without the option.
- `isMany`: the option can be repeated, and gives an array.
- `isRequired`: it is an error to leave the option out.

The options of the program can be anywhere. After the name of a command, the options of the command win: when both have the same flag, the command gets it.

An option is never the value of another one: `--name -f` is an error. Attach the value to give it anyway: `--name=-f`.

## Commands

- `defaultCommand` is the name of the command to run when there is none in the arguments.
- A program without `commands` has its own `run`. It takes options only: another argument is an error. `argumentHint: (argument) => text` adds a hint to the message, such as the option which was forgotten.
- `-h, --help`, `-V, --version` and `help [command]` are built in.
