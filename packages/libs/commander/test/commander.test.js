import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import {
  callProp,
  filter,
  forEach,
  get,
  noop,
  pick,
  pipe,
  pluck,
  prepend,
  tap,
} from "riocuru";
import { parse, run } from "../commander.js";

const list = mock.fn();

const failure = Error("no resource");
const rejectCommand = () => Promise.reject(failure);

const checkEqual = (expected) => (actual) => {
  assert.deepEqual(actual, expected);
};

const program = {
  name: "gc",
  version: "1.2.3",
  options: [
    { flags: "-i, --infra <file>", description: "infrastructure" },
    { flags: "--s3-dir <dir>", description: "directory", default: "artifacts" },
    { flags: "--noOpen", description: "do not open" },
    { flags: "--regions <region...>", description: "regions" },
    { flags: "-g, --group <group>", description: "group" },
    { flags: "-j, --json <file>", description: "json file" },
  ],
  commands: [
    {
      name: "list",
      aliases: ["l", "ls"],
      description: "List the resources",
      options: [
        { flags: "-a, --all", description: "all the resources" },
        { flags: "-g, --graph", description: "draw them" },
        { flags: "-t, --types <type>", description: "types", isMany: true },
        { flags: "--no-inventory-fetch", description: "do not fetch" },
        { flags: "-j, --json <file>", description: "inventory file" },
      ],
      run: list,
    },
    {
      name: "output",
      options: [{ flags: "-n, --name <name>", isRequired: true }],
      run: rejectCommand,
    },
    { name: "init", description: "Initialise", run: noop },
  ],
};

const toArgv = pipe(
  callProp("split", " "),
  filter(Boolean),
  prepend(["node", "gc.js"])
);

const parseLine = (definition) => pipe(toArgv, parse(definition));

const parsedFields = pick(["command", "programOptions", "commandOptions"]);

const testCommand = ({ line, command = "list", options, programOptions }) =>
  it(line, () =>
    pipe(
      line,
      parseLine(program),
      parsedFields,
      checkEqual({
        command,
        programOptions: { s3Dir: "artifacts", ...programOptions },
        commandOptions: { inventoryFetch: true, ...options },
      })
    )
  );

describe("parse", () => {
  pipe(
    [
      { line: "list" },
      { line: "l" },
      { line: "ls -a", options: { all: true } },
      { line: "l -ag", options: { all: true, graph: true } },
      { line: "l --no-inventory-fetch", options: { inventoryFetch: false } },
      { line: "l -t vpc --types ec2", options: { types: ["vpc", "ec2"] } },
      { line: "l -tvpc --types=a=b", options: { types: ["vpc", "a=b"] } },
      { line: "l --types=", options: { types: [""] } },
      { line: "l -t -1", options: { types: ["-1"] } },
      { line: "l -t-a --types=-g", options: { types: ["-a", "-g"] } },
      { line: "l other - -a", options: { all: true } },
      { line: "l -- -z" },
      { line: "-- l -a" },
      { line: "l -g", options: { graph: true } },
      {
        line: "-g vpc l -ag --group ec2",
        options: { all: true, graph: true },
        programOptions: { group: "ec2" },
      },
      {
        line: "-j program.json l -j list.json",
        options: { json: "list.json" },
        programOptions: { json: "program.json" },
      },
      { line: "l -a -- -z", options: { all: true } },
      {
        line: "-i iac.js --noOpen l -a",
        options: { all: true },
        programOptions: { infra: "iac.js", noOpen: true },
      },
      {
        line: "l -a --s3-dir=out -iiac.js -g",
        options: { all: true, graph: true },
        programOptions: { infra: "iac.js", s3Dir: "out" },
      },
      {
        line: "l --regions a b --regions c",
        programOptions: { regions: ["a", "b", "c"] },
      },
      {
        line: "--regions=a l --regions b",
        programOptions: { regions: ["a", "b"] },
      },
      {
        line: "l --regions a b -a",
        options: { all: true },
        programOptions: { regions: ["a", "b"] },
      },
    ],
    forEach(testCommand)
  );

  pipe(
    [
      ["lisst", "error: unknown command 'lisst'"],
      ["--bogus", "error: unknown option '--bogus'"],
      ["l --bogus -a", "error: unknown option '--bogus'"],
      ["l --all=yes", "error: unknown option '--all=yes'"],
      ["-i", "error: option '-i, --infra <file>' argument missing"],
      ["l -t", "error: option '-t, --types <type>' argument missing"],
      ["l -t -a", "error: option '-t, --types <type>' argument missing"],
      ["l -t -i iac.js", "error: option '-t, --types <type>' argument missing"],
      ["l -t -iiac.js", "error: option '-t, --types <type>' argument missing"],
      [
        "l -t --infra=iac.js",
        "error: option '-t, --types <type>' argument missing",
      ],
      ["output", "error: required option '-n, --name <name>' not specified"],
    ],
    forEach(([line, error]) =>
      it(`${line}: ${error}`, () => {
        assert.deepEqual(parseLine(program)(line), { error });
      })
    )
  );

  it("invalid flags", () => {
    assert.throws(
      () => parseLine({ name: "gc", options: [{ flags: "force" }] })(""),
      /invalid flags force/
    );
  });
});

const programHelp = `Usage: gc [options] [command]

Options:
  -V, --version          output the version number
  -i, --infra <file>     infrastructure
  --s3-dir <dir>         directory (default: "artifacts")
  --noOpen               do not open
  --regions <region...>  regions
  -g, --group <group>    group
  -j, --json <file>      json file
  -h, --help             display help for command

Commands:
  list|l [options]       List the resources
  output [options]
  init                   Initialise
  help [command]         display help for command`;

const listHelp = `Usage: gc list|l [options]

List the resources

Options:
  -a, --all             all the resources
  -g, --graph           draw them
  -t, --types <type>    types
  --no-inventory-fetch  do not fetch
  -j, --json <file>     inventory file
  -h, --help            display help for command`;

const trimLines = callProp("replaceAll", / +$/gm, "");

const testOutput = ([line, output]) =>
  it(`gc ${line}`, () => {
    assert.equal(trimLines(parseLine(program)(line).output), output);
  });

const setColumns = (value) =>
  Object.defineProperty(process.stdout, "columns", {
    value,
    configurable: true,
    writable: true,
  });

const optionHelp = pipe(
  (description) => ({
    name: "gc",
    options: [{ flags: "--all", description }],
  }),
  parse,
  (parseArgv) => parseArgv(["", "", "--help"]),
  get("output"),
  callProp("split", "\n"),
  callProp("slice", 4, -1)
);

const testWidth = ({ name, columns, description, lines }) =>
  it(name, (t) => {
    t.after(() => setColumns(undefined));
    setColumns(columns);
    assert.deepEqual(optionHelp(description), lines);
  });

describe("help", () => {
  pipe(
    [
      ["--help", programHelp],
      ["-h l", programHelp],
      ["help", programHelp],
      ["help list", listHelp],
      ["l -h", listHelp],
      ["l -a --help", listHelp],
      ["-V", "1.2.3"],
      ["l --version", "1.2.3"],
      ["-V -i", "1.2.3"],
      ["-V l", "1.2.3"],
    ],
    forEach(testOutput)
  );

  pipe(
    ["", "help bogus"],
    forEach((line) =>
      it(`gc ${line} is an error`, () => {
        assert.equal(trimLines(parseLine(program)(line).error), programHelp);
      })
    )
  );

  pipe(
    [
      {
        name: "long descriptions are wrapped in their column",
        columns: 60,
        description: "the resources, even those that are not managed by us",
        lines: [
          "  --all          the resources, even those that are not",
          "                 managed by us",
        ],
      },
      {
        name: "but not on a narrow terminal",
        columns: 30,
        description: "one two three four five six",
        lines: ["  --all          one two three four five six"],
      },
      {
        name: "nor on one without a known width",
        columns: 0,
        description: "one two three four five six",
        lines: ["  --all          one two three four five six"],
      },
    ],
    forEach(testWidth)
  );
});

const parseDefault = parseLine({ ...program, defaultCommand: "list" });

describe("a default command", () => {
  it("reads its options", () =>
    pipe(
      "-a",
      parseDefault,
      parsedFields,
      checkEqual({
        command: "list",
        programOptions: { s3Dir: "artifacts" },
        commandOptions: { all: true, inventoryFetch: true },
      })
    ));

  it("leaves the help to the program", () =>
    pipe(
      "-h",
      parseDefault,
      get("output"),
      trimLines,
      checkEqual(programHelp)
    ));
});

const parseSimple = parseLine({
  name: "convert",
  version: "1.0",
  options: [
    {
      flags: "-i, --input <file>",
      description: "manifest",
      isRequired: true,
    },
  ],
  run: noop,
});

describe("a program without commands", () => {
  it("options", () =>
    pipe(
      "-i a.yaml",
      parseSimple,
      get("programOptions"),
      checkEqual({ input: "a.yaml" })
    ));

  it("required option", () => {
    assert.match(parseSimple("").error, /required option '-i, --input <file>'/);
  });

  it("unknown option", () => {
    assert.match(parseSimple("-i a --all").error, /unknown option '--all'/);
  });

  it("unexpected argument", () => {
    assert.equal(parseSimple("-i a b").error, "error: unexpected argument 'b'");
  });

  it("unexpected argument, with a hint", () => {
    assert.equal(
      pipe(
        "b",
        parseLine({
          name: "convert",
          argumentHint: (argument) => `did you mean -i ${argument}?`,
          run: noop,
        }),
        get("error")
      ),
      "error: unexpected argument 'b', did you mean -i b?"
    );
  });

  it("help", () => {
    assert.match(parseSimple("--help").output, /^Usage: convert \[options\]\n/);
    assert.doesNotMatch(parseSimple("--help").output, /Commands/);
  });
});

const runLine = pipe(toArgv, run(program));

const testExit = ({ line, method, message, code }) =>
  it(`gc ${line} exits with ${code}`, (t) => {
    t.mock.method(process, "exit", noop);
    t.mock.method(console, method, noop);
    runLine(line);
    assert.deepEqual(callsOf(console[method]), [[message]]);
    assert.deepEqual(callsOf(process.exit), [[code]]);
  });

const callsOf = pipe(get("mock.calls"), pluck("arguments"));

describe("run", () => {
  it("gives the options to the command", () =>
    pipe(
      "l -a",
      runLine,
      tap(
        checkEqual({
          command: "list",
          programOptions: { s3Dir: "artifacts" },
          commandOptions: { all: true, inventoryFetch: true },
        })
      ),
      (parsed) => {
        assert.deepEqual(callsOf(list), [[parsed]]);
      }
    ));

  it("rejects like the command", () =>
    assert.rejects(runLine("output -n vpc"), /no resource/));

  pipe(
    [
      { line: "-V", method: "log", message: "1.2.3", code: 0 },
      {
        line: "lisst",
        method: "error",
        message: "error: unknown command 'lisst'",
        code: 1,
      },
    ],
    forEach(testExit)
  );
});
