#!/usr/bin/env node
// Configures npm trusted publishing (OIDC) for all public @grucloud/* packages
// so .github/workflows/publish.yml can publish without an NPM_TOKEN.
//
// Usage: pnpm release:trust [--dry-run] [--from <pkg>] [package...]
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { text } from "node:stream/consumers";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs, promisify, stripVTControlCharacters } from "node:util";
import {
  all,
  and,
  eq,
  filter,
  filterOut,
  findIndex,
  first,
  forEach,
  get,
  identity,
  includes,
  isIn,
  last,
  or,
  pipe,
  reject,
  replaceAll,
  size,
  slice,
  split,
  switchCase,
  tap,
  trim,
  tryCatch,
  uniq,
  unless,
  when,
} from "riocuru";

const REPO = "grucloud/grucloud";
const WORKFLOW = "publish.yml";
const registry = "--registry=https://registry.npmjs.org/";

const list = (name) => [
  "trust",
  "list",
  name,
  "--no-color",
  "--no-json",
  "--no-progress",
  registry,
];

const create = (name) => [
  "trust",
  "github",
  name,
  "--repo",
  REPO,
  "--file",
  WORKFLOW,
  "--allow-publish",
  "--yes",
  registry,
];

const capture = promisify(execFile);
const waitForClose = (child) => once(child, "close");

const listPackages = pipe(
  () =>
    capture("pnpm", [
      "--filter",
      "@grucloud/*",
      "-r",
      "list",
      "--depth",
      "-1",
      "--json",
    ]),
  get("stdout"),
  JSON.parse,
  filterOut(get("private")),
  filter(get("name"))
);

const cleanEnv = () =>
  Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !/^(npm|pnpm)_/i.test(key))
  );

const npm = tryCatch(
  pipe(
    (args) => capture("npm", args, { env: cleanEnv() }),
    all({ stdout: get("stdout"), status: 0 })
  ),
  all({ status: get("code"), stderr: get("stderr") })
);

// npm requires a terminal for authentication. Give it a pseudo-terminal so
// we can both show the live prompt and read the result without a second lookup.
const linuxCommand = switchCase(
  eq(get(1), "list"),
  `exec npm trust list "$TRUST_PACKAGE" --no-color --no-json --no-progress ${registry}`,
  `exec npm trust github "$TRUST_PACKAGE" --repo ${REPO} --file ${WORKFLOW} --allow-publish --yes ${registry}`
);

const terminalArgs = (args) =>
  pipe(
    process,
    switchCase(
      eq(get("platform"), "linux"),
      () => ["-qec", linuxCommand(args), "/dev/null"],
      () => ["-q", "/dev/null", "npm", ...args]
    )
  );

// Use a single consumer so the parser receives every chunk shown to the user.
async function* mirror(stream) {
  for await (const chunk of stream) {
    process.stdout.write(chunk);
    yield chunk;
  }
}

const terminalOutput = pipe(get("stdout"), mirror, text);

const interactiveNpm = (args) =>
  pipe(
    args,
    terminalArgs,
    (params) =>
      spawn("script", params, {
        stdio: ["inherit", "pipe", "inherit"],
        env: { ...cleanEnv(), TRUST_PACKAGE: args[2] },
      }),
    all({
      status: pipe(waitForClose, first),
      stdout: terminalOutput,
    })
  );

const succeeded = eq(get("status"), 0);
const hasCode = (code) => pipe(get("stderr", ""), includes(code));
const failed =
  (name) =>
  ({ status, stderr = "" }) =>
    reject(
      new Error(
        `npm trust failed for ${name} (${status}): ${stderr.match(/code (E\w+)/)?.[1] ?? "check npm login and package permissions"}`
      )
    );

// npm opens its browser prompt only with both stdin and stdout on a terminal.
const authenticate = ({ interactive, name, terminal }) =>
  pipe(
    unless(
      () => terminal,
      () =>
        reject(
          new Error(
            `EOTP for ${name}. Run pnpm release:trust in an interactive terminal.`
          )
        )
    ),
    tap(() =>
      console.log("Approve npm authentication for", name, "in your browser.")
    ),
    interactive
  );

// In lookup mode only an explicit empty response permits a write.
const readTrust = (options) =>
  pipe(
    options,
    get("name"),
    list,
    options.execute,
    when(
      hasCode("EOTP"),
      pipe(() => list(options.name), authenticate(options))
    ),
    unless(succeeded, failed(options.name)),
    get("stdout", ""),
    replaceAll("\x1b[1G\x1b[0K", "\n"),
    stripVTControlCharacters,
    trim,
    switchCase(
      (output) => /^\s*type:\s*\S+/m.test(output),
      true,
      pipe(
        split(/\r?\n/),
        last,
        trim,
        eq(`No trust configurations found for package (${options.name})`)
      ),
      false,
      () =>
        reject(
          new Error("Unexpected npm trust list output for " + options.name)
        )
    )
  );

const terminalAvailable = and(get("stdin.isTTY"), get("stdout.isTTY"));
const pause = (wait) => pipe(() => 2000, wait);

const conflict = or(
  pipe(get("stderr", ""), includes("E409")),
  pipe(get("stdout", ""), stripVTControlCharacters, includes("E409"))
);

const publisherExists = or(
  pipe(get("stderr", ""), includes("trusted publisher configuration")),
  pipe(
    get("stdout", ""),
    stripVTControlCharacters,
    includes("trusted publisher configuration")
  )
);

const writeTrust = (options) =>
  pipe(
    options,
    get("name"),
    create,
    switchCase(
      and(
        () => options.bulk,
        () => options.terminal
      ),
      options.interactive,
      options.execute
    ),
    when(
      hasCode("EOTP"),
      pipe(() => create(options.name), authenticate(options))
    ),
    switchCase(
      succeeded,
      tap(() => console.log("Configured", options.name)),
      conflict,
      switchCase(
        and(() => options.bulk, publisherExists),
        tap(() => console.log("Skipping conflicting publisher", options.name)),
        () => options.bulk,
        failed(options.name),
        pipe(
          () => readTrust(options),
          unless(Boolean, () =>
            reject(new Error("Unconfirmed trust conflict for " + options.name))
          )
        )
      ),
      failed(options.name)
    )
  );

const checkFirst = (options) =>
  pipe(
    options,
    readTrust,
    switchCase(
      Boolean,
      tap(() => console.log("Skipping existing trust", options.name)),
      () => options.dryRun,
      tap(() => console.log("Would configure", options.name)),
      pipe(pause(options.wait), () => options, writeTrust)
    )
  );

export const configureTrust = ({
  execute = npm,
  interactive = interactiveNpm,
  terminal = terminalAvailable(process),
  wait = delay,
  dryRun = false,
  bulk = true,
} = {}) =>
  forEach.series(({ name }) =>
    pipe(
      { name, execute, interactive, terminal, wait, bulk, dryRun },
      switchCase(
        and(
          () => bulk,
          () => dryRun
        ),
        tap(() => console.log("Would request publishing trust for", name)),
        () => bulk,
        pipe(
          tap(() => console.log("Requesting publishing trust for", name)),
          writeTrust,
          pause(wait)
        ),
        pipe(checkFirst, pause(wait))
      )
    )
  );

const fromPackage = (name) => (packages) =>
  pipe(
    packages,
    findIndex(eq(get("name"), name)),
    switchCase(
      eq(-1),
      () => reject(new Error("Unknown workspace: " + name)),
      (index) => packages.slice(index)
    )
  );

const namedPackages = (names) =>
  pipe(
    filter(pipe(get("name"), isIn(names))),
    unless(eq(size, names.length), () =>
      reject(new Error("Unknown workspace in " + names.join(", ")))
    )
  );

export const selectPackages = ({ from, names }) =>
  switchCase(
    and(
      () => from,
      () => names.length
    ),
    () => reject(new Error("Use --from or package names separately.")),
    () => from,
    fromPackage(from),
    () => names.length,
    namedPackages(names),
    identity
  );

const main = pipe(
  slice(2),
  (args) => ({
    args,
    allowPositionals: true,
    options: {
      check: { type: "boolean" },
      "dry-run": { type: "boolean" },
      from: { type: "string" },
    },
  }),
  parseArgs,
  ({ values, positionals }) =>
    pipe(
      {},
      listPackages,
      selectPackages({ from: values.from, names: uniq(positionals) }),
      configureTrust({ dryRun: values["dry-run"], bulk: !values.check })
    )
);

pipe(
  process.argv,
  tryCatch(main, ({ message }) => {
    console.error(message);
    process.exitCode = 1;
  })
);
