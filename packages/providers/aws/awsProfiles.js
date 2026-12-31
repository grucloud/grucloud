import { once } from "node:events";
import {
  all,
  applyTo,
  assign,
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
  objOf,
  pipe,
  pluck,
  reduce,
  size,
  switchCase,
  tap,
  tryCatch,
  when,
  replace,
  split,
  trim,
} from "riocuru";
import { drawTable } from "@grucloud/cli-table";
import { fromIni } from "@grucloud/credential-providers";
import { account, GetContactInformation } from "@grucloud/aws-client-account";
import { iam, ListAccountAliases } from "@grucloud/aws-client-iam";
import { sts, GetCallerIdentity } from "@grucloud/aws-client-sts";
import { findProfileRegion, send } from "./awsClients.js";
import { withSpinner } from "@grucloud/core/cli/providers/createProjectCommon.js";

export { listProfiles } from "./awsClients.js";

const OK = "OK";

const CONCURRENCY = 50;
const TIMEOUT = 15e3;

const ERRORS = [
  {
    pattern:
      /InvalidClientTokenId|UnrecognizedClient|SignatureDoesNotMatch|InvalidAccessKeyId/,
    status: "Invalid key",
  },
  {
    pattern: /ExpiredToken|expired|SSO Token|SSO session|sso login/i,
    status: "Session expired",
  },
  {
    pattern:
      /Could not resolve credentials|Unable to locate credentials|Partial credentials|could not be found or parsed/,
    status: "No credentials",
  },
  { pattern: /AccessDenied/, status: "Access denied" },
  { pattern: /MFA|multi-factor/, status: "MFA required" },
  { pattern: /AbortError|TimeoutError/, status: "No answer" },
  {
    pattern:
      /Could not connect|connection|fetch failed|ENOTFOUND|ECONN|ETIMEDOUT/i,
    status: "No connection",
  },
];

const toLines = pipe(split(/\r?\n/), map(trim), filterOut(isEmpty));

// The AWS SDK gives the code of some errors in the message, and others in the code.
const errorText = ({ name, code = "", message }) =>
  `${name} ${code}\n${message}`;

// What to show for an error: the last line when it is not a known one
const errorToStatus = pipe(errorText, (text) =>
  pipe(
    ERRORS,
    find(({ pattern }) => pattern.test(text)),
    get("status", pipe(text, toLines, last))
  )
);

const createSignal = (timeout) => AbortSignal.timeout(timeout);

const rejectOnAbort = (signal) =>
  pipe(once(signal, "abort"), () => Promise.reject(signal.reason));

// The credentials may come from a command which never ends: the time includes them
const withTimeout = (send) => (options) =>
  pipe(
    TIMEOUT,
    createSignal,
    (abortSignal) => [
      send({ ...options, abortSignal }),
      rejectOnAbort(abortSignal),
    ],
    (promises) => Promise.race(promises)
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
  replace(/^([^:]*:){5}/, ""),
  replace(/^assumed-role\/([^/]+).*/, "role/$1")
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

export const isWorking = eq(get("status"), OK);

const toSpinnerTexts = (profiles) => ({
  textStart: `Checking ${size(profiles)} AWS profiles`,
  textEnd: ({ textStart, result }) =>
    `${textStart}: ${pipe(result, filter(isWorking), size)} working`,
});

const REQUESTS = {
  identity: { client: sts, operation: GetCallerIdentity },
  aliases: { client: iam, operation: ListAccountAliases },
  contact: { client: account, operation: GetContactInformation },
};

// Without mfaCodeProvider: a profile which asks for an MFA code fails.
const sendRequest = ({ profile, request, abortSignal }) =>
  pipe(
    REQUESTS,
    get(request),
    assign({
      credentials: () => () => fromIni({ profile })(),
      abortSignal: () => abortSignal,
    }),
    send
  );

// [{ profile, status, account, user, name }], the last three being set when the keys work
export const checkProfiles = pipe(
  map.pool(CONCURRENCY, checkProfile(withTimeout(sendRequest))),
  filter(identity)
);

export const checkWithSpinner = (profiles) =>
  pipe(
    profiles,
    toSpinnerTexts,
    withSpinner,
    applyTo(() => checkProfiles(profiles))
  );

const DEFAULT_PROFILE = "default";

const readRegion = pipe(objOf("profile"), findProfileRegion);

// The region which gc uses for this profile: its own one, or the one of the default profile
export const findRegion = pipe(
  readRegion,
  when(isEmpty, () => readRegion(DEFAULT_PROFILE))
);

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
