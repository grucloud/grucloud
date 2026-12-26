import assert from "node:assert/strict";
import { once } from "node:events";
import { chmod, mkdtemp, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { text } from "node:stream/consumers";
import { after, before, beforeEach, describe, it } from "node:test";
import {
  all,
  and,
  applyTo,
  callProp,
  eq,
  filter,
  filterOut,
  findIndex,
  flatMap,
  get,
  identity,
  includes,
  last,
  map,
  noop,
  objOf,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
} from "riocuru";
import { injectAnswers } from "@grucloud/prompts";
import { nukeTargets, toTargets } from "../nukeTargets.js";

// No AWS account is used: a local server plays AWS, with two accounts which have one log group each.
const CREDENTIALS = `[e2e-a]
aws_access_key_id = KEYA
aws_secret_access_key = secret
[e2e-b]
aws_access_key_id = KEYB
aws_secret_access_key = secret
`;

const PREFIX = path.join(tmpdir(), "gc-aws-nuke-");

const DESCRIBE = "DescribeLogGroups";
const DELETE = "DeleteLogGroup";

const context = {};

const writeHome = pipe(
  () => mkdtemp(PREFIX),
  tap((dir) => writeFile(path.join(dir, "credentials"), CREDENTIALS)),
  tap((dir) => writeFile(path.join(dir, "config"), "")),
  tap((dir) => writeFile(path.join(dir, "aws"), "#!/bin/sh\necho '{}'\n")),
  tap((dir) => chmod(path.join(dir, "aws"), 0o755))
);

const toKey = pipe(
  get("headers.authorization"),
  (authorization) => /Credential=(\w+)/.exec(authorization),
  get(1)
);

// "Logs_20140328.DeleteLogGroup" => "DeleteLogGroup"
const toAction = pipe(
  get("headers.x-amz-target", ""),
  callProp("split", "."),
  last
);

// STS and IAM reply in XML. The lists of IAM are empty.
const toXml = (action) =>
  `<${action}Response><${action}Result><Account>123456789012</Account><IsTruncated>false</IsTruncated><Policies/></${action}Result></${action}Response>`;

const isXml = pipe(get("body"), includes("Action="));

const replyXml = pipe(
  ({ body }) => new URLSearchParams(body),
  callProp("get", "Action"),
  toXml
);

const DENIED = JSON.stringify({
  __type: "AccessDeniedException",
  message: "not allowed",
});

const toReply = (statusCode) =>
  all({ statusCode: () => statusCode, content: identity });

const describeLogGroups = ({ key }) =>
  pipe(
    context,
    get("logGroups"),
    filter(eq(get("key"), key)),
    map(pick(["logGroupName"])),
    objOf("logGroups"),
    JSON.stringify
  );

const deleteLogGroup = ({ key, body }) =>
  pipe(
    body,
    JSON.parse,
    ({ logGroupName }) =>
      filterOut(
        and(eq(get("key"), key), eq(get("logGroupName"), logGroupName))
      ),
    applyTo(context.logGroups),
    (logGroups) => {
      context.logGroups = logGroups;
    },
    () => "{}"
  );

const reply = pipe(
  tap((request) => {
    context.requests.push(request);
  }),
  switchCase(
    isXml,
    pipe(replyXml, toReply(200)),
    eq(get("action"), DESCRIBE),
    pipe(describeLogGroups, toReply(200)),
    and(eq(get("action"), DELETE), ({ key }) => eq(key, context.deniedKey)()),
    pipe(() => DENIED, toReply(400)),
    eq(get("action"), DELETE),
    pipe(deleteLogGroup, toReply(200)),
    pipe(() => "{}", toReply(200))
  )
);

const send =
  (response) =>
  ({ statusCode, content }) =>
    response.writeHead(statusCode).end(content);

// eslint-disable-next-line riocuru/no-multiple-params -- the signature of node:http
const handle = (request, response) =>
  pipe(
    request,
    all({ key: toKey, action: toAction, body: text }),
    reply,
    send(response)
  );

const waitFor = (event) => (emitter) => once(emitter, event);

const startServer = pipe(
  () => createServer(handle),
  tap(callProp("listen", 0, "127.0.0.1")),
  tap(waitFor("listening"))
);

const nuke = ({ t, answers = [], ...options }) =>
  pipe(
    ["e2e-a", "e2e-b"],
    tap(() => {
      t.mock.method(console, "log", noop);
      t.mock.method(console, "error", noop);
      injectAnswers(answers);
    }),
    flatMap((profile) =>
      toTargets({ profile, regions: ["us-east-1"], withProfile: true })
    ),
    (targets) => ({
      targets,
      includeGroups: ["CloudWatchLogs"],
      awsConfig: { endpoint: context.endpoint },
      workingDirectory: context.directory,
      ...options,
    }),
    nukeTargets
  );

const isDelete = eq(get("action"), DELETE);

// The accounts which were asked to delete something
const deletedKeys = pipe(
  () => context.requests,
  filter(isDelete),
  pluck("key"),
  callProp("toSorted")
);

const listedKeysOf = pipe(
  filter(eq(get("action"), DESCRIBE)),
  pluck("key"),
  (keys) => [...new Set(keys)],
  callProp("toSorted")
);

// The accounts which were listed before anything was deleted
const listedKeys = pipe(
  () => context.requests,
  all({ requests: identity, end: findIndex(isDelete) }),
  ({ requests, end }) => requests.slice(0, end),
  listedKeysOf
);

// The accounts which were used once the deletion has started
const keysAfterListing = pipe(
  () => context.requests,
  all({ requests: identity, start: findIndex(isDelete) }),
  ({ requests, start }) => requests.slice(start),
  pluck("key"),
  (keys) => [...new Set(keys)]
);

describe("nukeTargets", () => {
  before(
    pipe(
      () => ({}),
      tap(() =>
        pipe(writeHome, (directory) => {
          context.directory = directory;
          process.env.PATH = `${directory}:/usr/bin:/bin`;
          process.env.AWS_SHARED_CREDENTIALS_FILE = path.join(
            directory,
            "credentials"
          );
          process.env.AWS_CONFIG_FILE = path.join(directory, "config");
        })()
      ),
      startServer,
      (server) => {
        context.server = server;
        context.endpoint = `http://127.0.0.1:${server.address().port}`;
      }
    )
  );

  after(() => context.server.close());

  beforeEach(() => {
    context.deniedKey = undefined;
    context.requests = [];
    context.logGroups = [
      { key: "KEYA", logGroupName: "group-a" },
      { key: "KEYB", logGroupName: "group-b" },
    ];
  });

  it("lists all the accounts, asks once, then destroys in each account", (t) =>
    pipe({ t, answers: [true] }, nuke, () => {
      assert.deepEqual(listedKeys(), ["KEYA", "KEYB"]);
      assert.deepEqual(deletedKeys(), ["KEYA", "KEYB"]);
      assert.deepEqual(context.logGroups, []);
    }));

  it("only uses the accounts with something to delete after the listing", (t) =>
    pipe(
      { t, answers: [true] },
      tap(() => {
        context.logGroups = [{ key: "KEYA", logGroupName: "group-a" }];
      }),
      nuke,
      () => {
        assert.deepEqual(listedKeys(), ["KEYA", "KEYB"]);
        assert.deepEqual(keysAfterListing(), ["KEYA"]);
        assert.deepEqual(context.logGroups, []);
      }
    ));

  it("destroys nothing when the answer is no", (t) =>
    pipe({ t, answers: [false] }, nuke, () => {
      assert.deepEqual(deletedKeys(), []);
    }));

  it("does not ask with force", (t) =>
    pipe({ t, force: true }, nuke, () => {
      assert.deepEqual(context.logGroups, []);
    }));

  // Without an answer to give, a question would fail
  it("only lists with dryRun, even with force", (t) =>
    pipe(
      [{ dryRun: true }, { dryRun: true, force: true }],
      map.series((options) => nuke({ t, ...options })),
      () => {
        assert.deepEqual(listedKeysOf(context.requests), ["KEYA", "KEYB"]);
        assert.deepEqual(deletedKeys(), []);
        assert.equal(context.logGroups.length, 2);
      }
    ));

  it("still destroys in the other accounts when one fails, and fails", (t) =>
    pipe(
      { t, force: true },
      tap(() => {
        context.deniedKey = "KEYA";
      }),
      (options) => assert.rejects(() => nuke(options)),
      () => {
        assert.deepEqual(context.logGroups, [
          { key: "KEYA", logGroupName: "group-a" },
        ]);
      }
    ));
});
