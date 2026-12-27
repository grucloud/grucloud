import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { first, find, forEach, get, pipe, switchCase } from "riocuru";
import { checkProfiles, findRegion, listProfiles } from "../awsProfiles.js";
import { isolateAws } from "./isolateAws.js";

const CONFIG = `[default]
region = us-east-1

[profile alias]
aws_access_key_id = ALIAS
aws_secret_access_key = secret

[sso-session my-sso]
sso_start_url = https://example.com/start
sso_region = us-east-1

[profile sso]
sso_session = my-sso
sso_account_id = 111111111111
sso_role_name = dev

[profile mfa]
role_arn = arn:aws:iam::111111111111:role/dev
source_profile = alias
mfa_serial = arn:aws:iam::111111111111:mfa/me

[profile command]
credential_process = exit 1
`;

const CREDENTIALS = `[alias]
aws_access_key_id = ALIAS

[contact]
aws_access_key_id = CONTACT
aws_secret_access_key = secret

[old]
aws_access_key_id = OLD
aws_secret_access_key = secret

[offline]
aws_access_key_id = OFFLINE
aws_secret_access_key = secret
`;

const PROFILES = [
  "default",
  "alias",
  "sso",
  "mfa",
  "command",
  "contact",
  "old",
  "offline",
];

const identity = (user) =>
  `<GetCallerIdentityResponse><GetCallerIdentityResult><Account>111111111111</Account><Arn>arn:aws:${user}</Arn></GetCallerIdentityResult></GetCallerIdentityResponse>`;

const aliases = (content) =>
  `<ListAccountAliasesResponse><ListAccountAliasesResult><AccountAliases>${content}</AccountAliases></ListAccountAliasesResult></ListAccountAliasesResponse>`;

const failure = (code) =>
  `<ErrorResponse><Error><Code>${code}</Code><Message>no</Message></Error></ErrorResponse>`;

// By access key and service, the answers of AWS
const ANSWERS = [
  {
    scope: /=ALIAS\/.*\/sts\//,
    body: identity("iam::111111111111:user/admin"),
  },
  {
    scope: /=ALIAS\/.*\/iam\//,
    body: aliases("<member>my-company</member>"),
  },
  {
    scope: /=CONTACT\/.*\/sts\//,
    body: identity("sts::111111111111:assumed-role/dev/session"),
  },
  { scope: /=CONTACT\/.*\/iam\//, body: aliases("") },
  {
    scope: /=CONTACT\/.*\/account\//,
    body: '{"ContactInformation":{"FullName":"Jane"}}',
  },
  {
    scope: /=OLD\//,
    status: 403,
    body: failure("InvalidClientTokenId"),
  },
];

const toResponse = ({ body, status = 200 }) => new Response(body, { status });

const fakeFetch = (...[, { headers }]) =>
  pipe(
    ANSWERS,
    find(({ scope }) => scope.test(headers.authorization)),
    switchCase(Boolean, toResponse, () =>
      Promise.reject(new TypeError("fetch failed"))
    )
  );

const equal = (expected) => (actual) => assert.deepEqual(actual, expected);

const testStatus = ([profile, expected]) =>
  it(`${profile}: ${expected.status}`, () =>
    pipe([profile], checkProfiles, first, equal({ profile, ...expected })));

const STATUS = [
  [
    "alias",
    {
      account: "111111111111",
      user: "user/admin",
      status: "OK",
      name: "my-company",
    },
  ],
  [
    "contact",
    { account: "111111111111", user: "role/dev", status: "OK", name: "Jane" },
  ],
  ["default", { status: "No credentials" }],
  ["unknown", { status: "No credentials" }],
  ["sso", { status: "Session expired" }],
  ["mfa", { status: "MFA required" }],
  ["old", { status: "Invalid key" }],
  ["offline", { status: "No connection" }],
];

describe("awsProfiles", () => {
  isolateAws({ config: CONFIG, credentials: CREDENTIALS, fetch: fakeFetch });

  it("lists the profiles of both files once", () =>
    pipe({}, listProfiles, equal(PROFILES)));

  it("the region of the default profile, for a profile without region", () =>
    pipe("alias", findRegion, equal("us-east-1")));

  pipe(STATUS, forEach(testStatus));
});
