import { spawn } from "node:child_process";
import { once } from "node:events";
import { platform } from "node:process";
import { text } from "node:stream/consumers";
import {
  all,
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
  switchCase(eq(get("code"), 0), get("stdout"), (result) =>
    Promise.reject(result)
  )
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

// The region configured for this profile, or undefined
const readRegion = tryCatch(
  pipe(
    (profile) => ["configure", "get", "region", "--profile", profile],
    execAws,
    toLines,
    first
  ),
  () => undefined
);

const DEFAULT_PROFILE = "default";

// The region which gc uses for this profile: its own one, or the one of the default profile
export const findRegion = pipe(
  readRegion,
  when(isEmpty, () => readRegion(DEFAULT_PROFILE))
);

const ERRORS = [
  {
    pattern:
      /InvalidClientTokenId|UnrecognizedClient|SignatureDoesNotMatch|InvalidAccessKeyId/,
    status: "Invalid key",
  },
  {
    pattern: /ExpiredToken|expired|SSO Token/i,
    status: "Session expired",
  },
  {
    pattern: /Unable to locate credentials|Partial credentials/,
    status: "No credentials",
  },
  { pattern: /AccessDenied/, status: "Access denied" },
  { pattern: /MFA/, status: "MFA required" },
  { pattern: /Could not connect|connection/i, status: "No connection" },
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

const getAlias = optional(
  pipe(
    ({ profile }) => ({ profile, command: ["iam", "list-account-aliases"] }),
    execAwsJson,
    get("AccountAliases[0]")
  )
);

const getContactName = optional(
  pipe(
    ({ profile }) => ({
      profile,
      command: ["account", "get-contact-information"],
    }),
    execAwsJson,
    get("ContactInformation.FullName")
  )
);

// arn:aws:iam::123456789012:user/admin => user/admin
// arn:aws:sts::123456789012:assumed-role/admin/my-session => role/admin
const arnToUser = pipe(
  callProp("replace", /^([^:]*:){5}/, ""),
  callProp("replace", /^assumed-role\/([^/]+).*/, "role/$1")
);

const checkProfile = (profile) =>
  pipe(
    { profile, command: ["sts", "get-caller-identity"] },
    tryCatch(
      pipe(
        execAwsJson,
        all({
          profile: () => profile,
          account: get("Account"),
          user: pipe(get("Arn", ""), arnToUser),
          status: () => OK,
        }),
        assign({ name: getAlias }),
        when(pipe(get("name"), isEmpty), assign({ name: getContactName }))
      ),
      pipe(errorToStatus, (status) => ({ profile, status }))
    )
  );

// [{ profile, status, account, user, name }], the last three being set when the keys work
export const checkProfiles = pipe(
  map.pool(CONCURRENCY, checkProfile),
  filter(identity)
);

export const isWorking = eq(get("status"), OK);

export const checkWithSpinner = (profiles) =>
  execCommand({
    textStart: `Checking ${size(profiles)} AWS profiles`,
    textEnd: ({ textStart, result }) =>
      `${textStart}: ${pipe(result, filter(isWorking), size)} working`,
  })(() => checkProfiles(profiles));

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

const profilesTable = pipe(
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
  (rows) => pipe(rows, drawTable({ colWidths: colWidths(rows) }))
);

export const displayTable = tap(
  pipe(
    profilesTable,
    tap((table) => console.log(table))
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
