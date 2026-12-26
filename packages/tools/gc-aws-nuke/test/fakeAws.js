import { chmod, mkdtemp, writeFile } from "node:fs/promises";
import http from "node:http";
import { once } from "node:events";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  all,
  assign,
  callProp,
  forEach,
  get,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";

const PREFIX = path.join(tmpdir(), "gc-aws-nuke-");

const wrap = (tag) => (content) => `<${tag}>${content}</${tag}>`;

const toXml = (operation) =>
  pipe(wrap(`${operation}Result`), wrap(`${operation}Response`));

const identity = pipe(
  ({ account, user }) =>
    `<Arn>arn:aws:${user}</Arn><Account>${account}</Account>`,
  toXml("GetCallerIdentity")
);

const aliases = pipe(
  switchCase(get("alias"), pipe(get("alias"), wrap("member")), ""),
  wrap("AccountAliases"),
  toXml("ListAccountAliases")
);

const contact = ({ fullName }) =>
  JSON.stringify({ ContactInformation: { FullName: fullName } });

const failure = pipe(
  ({ code, message }) => `<Code>${code}</Code><Message>${message}</Message>`,
  wrap("Error"),
  wrap("ErrorResponse")
);

const RESPONSES = { sts: identity, iam: aliases, account: contact };

const CREDENTIAL =
  /Credential=(?<key>[^/]+)\/\d+\/[^/]+\/(?<service>[^/]+)\/aws4_request/;

// The access key, and the service which is called
const readCredential = pipe(
  get("headers.authorization"),
  callProp("match", CREDENTIAL),
  get("groups")
);

const toReply = switchCase(
  get("account.code"),
  all({ status: () => 403, body: pipe(get("account"), failure) }),
  all({
    status: () => 200,
    body: ({ account, service }) => RESPONSES[service](account),
  })
);

// accounts: { [access key]: { account, user, alias, fullName } or { code, message } }
const answer =
  ({ accounts }) =>
  (...[request, response]) =>
    pipe(
      request,
      readCredential,
      assign({ account: ({ key }) => accounts[key] }),
      toReply,
      ({ status, body }) => response.writeHead(status).end(body)
    );

const createServer = (listener) => http.createServer(listener);

const waitFor = (event) => (emitter) => once(emitter, event);

const setVariable = ([name, value]) => {
  process.env[name] = value;
};

const startServer = pipe(
  answer,
  createServer,
  callProp("listen", 0, "127.0.0.1"),
  callProp("unref"),
  tap(waitFor("listening")),
  callProp("address"),
  ({ port }) => `http://127.0.0.1:${port}`
);

const createDirectory = () => mkdtemp(PREFIX);

const writeFiles = ({ directory, files }) =>
  pipe(
    files,
    Object.entries,
    forEach(([name, content]) => writeFile(path.join(directory, name), content))
  );

const makeExecutable = ({ directory }) =>
  chmod(path.join(directory, "aws"), 0o755);

const setEnvironment = pipe(
  ({ directory, url }) => ({
    HOME: directory,
    PATH: `${directory}:/usr/bin:/bin`,
    AWS_CONFIG_FILE: path.join(directory, "config"),
    AWS_SHARED_CREDENTIALS_FILE: path.join(directory, "credentials"),
    AWS_ENDPOINT_URL: url,
  }),
  Object.entries,
  forEach(setVariable)
);

// No AWS account is used: starts a server for the AWS SDK, which only knows these accounts,
// and writes the AWS config files, and the aws command, in a new directory => the directory
export const startFakeAws = pipe(
  assign({
    url: startServer,
    directory: createDirectory,
    files: pick(["aws", "config", "credentials"]),
  }),
  tap(writeFiles),
  tap(makeExecutable),
  tap(setEnvironment),
  get("directory")
);
