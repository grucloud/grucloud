import { spawn } from "node:child_process";
import { once } from "node:events";
import { platform } from "node:process";
import { text } from "node:stream/consumers";
import {
  all,
  applyTo,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  first,
  forEach,
  get,
  groupBy,
  identity,
  isEmpty,
  last,
  map,
  not,
  pipe,
  pluck,
  reduce,
  size,
  switchCase,
  tap,
  tryCatch,
  when,
  reject,
} from "riocuru";
import { drawTable } from "@grucloud/cli-table";
import { execCommand } from "./createProjectCommon.js";

const OK = "OK";

// Each check starts a process of the aws CLI.
const CONCURRENCY = 8;
const TIMEOUT = 15e3;

const waitForClose = (child) => once(child, "close");

// Without a shell: the profiles can have any name.
// Without a terminal: a profile which asks for an MFA code fails instead of waiting for it.
const startAws = (args) =>
  spawn("aws", args, {
    timeout: TIMEOUT,
    detached: not(eq(platform, "win32"))(),
    stdio: ["ignore", "pipe", "pipe"],
  });

const execAws = pipe(
  startAws,
  all({
    stdout: pipe(get("stdout"), text),
    stderr: pipe(get("stderr"), text),
    code: pipe(waitForClose, first),
  }),
  switchCase(eq(get("code"), 0), get("stdout"), reject)
);

const execAwsJson = ({ profile, command }) =>
  pipe(
    [
      ...command,
      "--region",
      "us-east-1",
      "--output",
      "json",
      "--profile",
      profile,
    ],
    execAws,
    JSON.parse
  );

const toLines = pipe(
  callProp("split", /\r?\n/),
  map(callProp("trim")),
  filterOut(isEmpty)
);

// The names of the profiles of this machine
export const listProfiles = pipe(
  () => ["configure", "list-profiles"],
  execAws,
  toLines
);

const ERRORS = [
  {
    pattern:
      /InvalidClientTokenId|UnrecognizedClient|SignatureDoesNotMatch|InvalidAccessKeyId/,
    status: "Invalid key",
  },
  {
    pattern: /ExpiredToken|expired|SSO Token|SSO session/i,
    status: "Session expired",
  },
  {
    pattern:
      /Unable to locate credentials|Partial credentials|could not be found or parsed/,
    status: "No credentials",
  },
  { pattern: /AccessDenied/, status: "Access denied" },
  { pattern: /MFA|multi-factor/, status: "MFA required" },
  { pattern: /AbortError|TimeoutError/, status: "No answer" },
  {
    pattern: /Could not connect|connection|ENOTFOUND|ECONN|ETIMEDOUT/i,
    status: "No connection",
  },
];

// What to show for { code, stderr }. The process has no code when the time is over.
const errorToStatus = switchCase(
  eq(get("code"), null),
  "No answer",
  pipe(get("stderr", ""), (error) =>
    pipe(
      ERRORS,
      find(({ pattern }) => pattern.test(error)),
      get("status", pipe(error, toLines, last) ?? "Failed")
    )
  )
);

// Most users cannot read the name of their account: it is optional.
const optional = (fn) => tryCatch(fn, () => undefined);

const getAlias = (send) =>
  optional(
    pipe(
      all({ profile: get("profile"), request: () => "aliases" }),
      send,
      get("AccountAliases[0]")
    )
  );

const getContactName = (send) =>
  optional(
    pipe(
      all({ profile: get("profile"), request: () => "contact" }),
      send,
      get("ContactInformation.FullName")
    )
  );

// arn:aws:iam::123456789012:user/admin => user/admin
// arn:aws:sts::123456789012:assumed-role/admin/my-session => role/admin
const arnToUser = pipe(
  callProp("replace", /^([^:]*:){5}/, ""),
  callProp("replace", /^assumed-role\/([^/]+).*/, "role/$1")
);

const checkProfile = (send) => (profile) =>
  pipe(
    { profile, request: "identity" },
    tryCatch(
      pipe(
        send,
        all({
          profile: () => profile,
          account: get("Account"),
          user: pipe(get("Arn", ""), arnToUser),
          status: () => OK,
        }),
        assign({ name: getAlias(send) }),
        when(pipe(get("name"), isEmpty), assign({ name: getContactName(send) }))
      ),
      pipe(errorToStatus, (status) => ({ profile, status }))
    )
  );

// [{ profile, status, account, user, name }], the last three being set when the keys work
// send({ profile, request }): asks AWS for the "identity", the "aliases" or the "contact",
// and rejects with { code, stderr }
export const createCheckProfiles = ({ send, concurrency }) =>
  pipe(map.pool(concurrency, checkProfile(send)), filter(identity));

export const isWorking = eq(get("status"), OK);

const toSpinnerTexts = (profiles) => ({
  textStart: `Checking ${size(profiles)} AWS profiles`,
  textEnd: ({ textStart, result }) =>
    `${textStart}: ${pipe(result, filter(isWorking), size)} working`,
});

export const createCheckWithSpinner = (checkProfiles) => (profiles) =>
  pipe(
    profiles,
    toSpinnerTexts,
    execCommand,
    applyTo(() => checkProfiles(profiles))
  );

const COMMANDS = {
  identity: ["sts", "get-caller-identity"],
  aliases: ["iam", "list-account-aliases"],
  contact: ["account", "get-contact-information"],
};

const sendWithCli = ({ profile, request }) =>
  execAwsJson({ profile, command: COMMANDS[request] });

// With the aws CLI. The AWS provider has the same ones with the AWS SDK, which are faster.
export const checkProfiles = createCheckProfiles({
  send: sendWithCli,
  concurrency: CONCURRENCY,
});

export const checkWithSpinner = createCheckWithSpinner(checkProfiles);

const HEADER = ["Profile", "Account", "User", "Status", "Name"];
const MAX_WIDTH = 50;
const PADDING = 2;

const longest = reduce((max, text = "") => Math.max(max, size(text)), 0);

const columnWidth = (index) =>
  pipe(pluck(index), longest, (width) => Math.min(width, MAX_WIDTH) + PADDING);

const colWidths = all([
  columnWidth(0),
  columnWidth(1),
  columnWidth(2),
  columnWidth(3),
  columnWidth(4),
]);

export const displayTable = tap(
  pipe(
    map(
      all([
        get("profile"),
        get("account"),
        get("user"),
        get("status"),
        get("name"),
      ])
    ),
    (rows) => [HEADER, ...rows],
    (rows) =>
      pipe(rows, drawTable({ colWidths: colWidths(rows) }), tap(console.log))
  )
);

// The first profile of each account, from the result of checkProfiles
export const onePerAccount = pipe(
  groupBy("account"),
  (accounts) => [...accounts.values()],
  tap(
    forEach(([{ profile }, ...others]) =>
      pipe(
        others,
        forEach((other) =>
          console.log(`Not using ${other.profile}, same account as ${profile}`)
        )
      )
    )
  ),
  map(first)
);
