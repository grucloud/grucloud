import { once } from "node:events";
import { access } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  get,
  keys,
  map,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

// The profiles of the tests, whose access key is the name of the profile
const ACCOUNTS = {
  "e2e-a": { account: "1", user: "a" },
  "e2e-b": { account: "2", user: "b" },
  "e2e-same-as-a": { account: "1", user: "other" },
  "e2e-old": { code: "InvalidClientTokenId" },
};

const toProfile = (name) =>
  `[${name}]\naws_access_key_id = ${name}\naws_secret_access_key = secret\n`;

export const CREDENTIALS = pipe(
  ACCOUNTS,
  keys,
  map(toProfile),
  callProp("join", "\n")
);

const CREDENTIAL =
  /Credential=(?<key>[^/]+)\/\d+\/[^/]+\/(?<service>[^/]+)\/aws4_request/;

// The access key, and the service which is called
const readCredential = pipe(
  get("headers.authorization"),
  callProp("match", CREDENTIAL),
  get("groups")
);

const identity = ({ account: { account, user } }) =>
  `<GetCallerIdentityResponse><GetCallerIdentityResult><Arn>arn:aws:iam::${account}:user/${user}</Arn><Account>${account}</Account></GetCallerIdentityResult></GetCallerIdentityResponse>`;

const failure = (code) =>
  `<ErrorResponse><Error><Code>${code}</Code><Message>${code}</Message></Error></ErrorResponse>`;

// No account has a name
const RESPONSES = {
  sts: identity,
  iam: () =>
    "<ListAccountAliasesResponse><ListAccountAliasesResult><AccountAliases/></ListAccountAliasesResult></ListAccountAliasesResponse>",
  account: () => "{}",
};

const isRevoked = tryCatch(
  pipe(
    ({ root }) => path.join(root, "revoked"),
    access,
    () => true
  ),
  () => false
);

const toReply = switchCase(
  get("account.code"),
  ({ account: { code } }) => ({ status: 403, body: failure(code) }),
  and(eq(get("key"), "e2e-b"), isRevoked),
  () => ({ status: 403, body: failure("ExpiredToken") }),
  all({
    status: () => 200,
    body: ({ service, ...context }) => RESPONSES[service](context),
  })
);

const answer =
  (root) =>
  (...[request, response]) =>
    pipe(
      request,
      readCredential,
      assign({ root: () => root, account: ({ key }) => ACCOUNTS[key] }),
      toReply,
      ({ status, body }) => response.writeHead(status).end(body)
    );

const createServer = (listener) => http.createServer(listener);

const waitFor = (event) => (emitter) => once(emitter, event);

// No AWS account is used: this server only knows the profiles above.
// e2e-b stops working when the directory has a file named "revoked".
export const startFakeAws = pipe(
  answer,
  createServer,
  callProp("listen", 0, "127.0.0.1"),
  callProp("unref"),
  tap(waitFor("listening")),
  callProp("address"),
  ({ port }) => `http://127.0.0.1:${port}`
);
