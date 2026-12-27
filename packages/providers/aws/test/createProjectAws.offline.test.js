import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { beforeEach, describe, it } from "node:test";
import {
  all,
  callProp,
  get,
  includes,
  not,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { injectAnswers } from "@grucloud/prompts";
import { isolateAws, removeVariables } from "./isolateAws.js";
import { createProjectAws, isAuthenticated } from "../createProjectAws.js";

const KEYS = ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"];

const PROFILES = `[profile good]
region = us-east-1

[profile china]
region = cn-north-1

[profile sso]
sso_start_url = https://example.com/start
sso_region = eu-west-1
sso_account_id = 123456789012
sso_role_name = Admin
`;

const PROFILE_KEYS = `[good]
aws_access_key_id = GOOD
aws_secret_access_key = SECRET

[china]
aws_access_key_id = GOOD
aws_secret_access_key = SECRET

[wrong]
aws_access_key_id = BAD
aws_secret_access_key = SECRET

[flow]
aws_access_key_id = GOOD
aws_secret_access_key = SECRET
`;

const WRONG_KEYS = `<ErrorResponse><Error><Type>Sender</Type><Code>InvalidClientTokenId</Code><Message>The security token included in the request is invalid.</Message></Error></ErrorResponse>`;

const IDENTITY = `<GetCallerIdentityResponse><GetCallerIdentityResult><Account>123456789012</Account><Arn>arn:aws:iam::123456789012:user/me</Arn><UserId>ME</UserId></GetCallerIdentityResult></GetCallerIdentityResponse>`;

const REGIONS = `<DescribeRegionsResponse><regionInfo><item><regionName>eu-west-1</regionName></item><item><regionName>us-east-1</regionName></item></regionInfo></DescribeRegionsResponse>`;

const xml = (status) => (body) => () => new Response(body, { status });

const requests = [];

const save = (request) => requests.push(request);

// Only the keys which start with GOOD are valid
const answer = switchCase(
  not(pipe(get("authorization"), includes("Credential=GOOD"))),
  xml(403)(WRONG_KEYS),
  pipe(get("body"), includes("DescribeRegions")),
  xml(200)(REGIONS),
  xml(200)(IDENTITY)
);

const receive = pipe(
  all({
    host: (request) => new URL(request.url).host,
    authorization: (request) => request.headers.get("authorization"),
    body: callProp("text"),
  }),
  tap(save),
  answer
);

// eslint-disable-next-line riocuru/no-multiple-params -- the signature of fetch
const fakeFetch = (url, options) => receive(new Request(url, options));

const sentTo = (expected) => () =>
  assert.deepEqual(requests.map(get("host")), expected);

const equal = (expected) => (actual) => assert.deepEqual(actual, expected);

const match = (expected) => (actual) => assert.match(actual, expected);

// The file which this variable gives
const readText = (name) => () => readFile(process.env[name], "utf8");

const isAccount = pipe(get("Account"), equal("123456789012"));

const answerWith = (answers) => tap(() => injectAnswers(answers));

const createProject = createProjectAws({});

const clearRequests = () => {
  requests.length = 0;
};

describe("createProjectAws", () => {
  isolateAws({
    config: PROFILES,
    credentials: PROFILE_KEYS,
    fetch: fakeFetch,
  });

  beforeEach(clearRequests);

  it("the account of the profile", () =>
    pipe({ profile: "good" }, isAuthenticated, isAccount));

  it("the region of the profile, without regionMain", () =>
    pipe(
      { profile: "china" },
      isAuthenticated,
      sentTo(["sts.cn-north-1.amazonaws.com.cn"])
    ));

  it("the endpoint of the environment", () =>
    pipe(
      { profile: "good" },
      tap(() => {
        process.env.AWS_ENDPOINT_URL = "http://localhost:4567";
      }),
      tryCatch(isAuthenticated, undefined, () =>
        removeVariables(["AWS_ENDPOINT_URL"])
      ),
      sentTo(["localhost:4567"])
    ));

  it("a profile which does not exist is an error", () =>
    pipe(
      { profile: "x" },
      isAuthenticated,
      equal({ error: "The config profile (x) could not be found" }),
      sentTo([])
    ));

  it("does not ask for the keys of an SSO profile", () =>
    pipe(
      { profile: "sso" },
      isAuthenticated,
      get("error"),
      match(/aws sso login/),
      sentTo([])
    ));

  it("asks for new keys, and saves them", () =>
    pipe(
      { profile: "wrong" },
      answerWith([false, "GOOD2", "SECRET2"]),
      isAuthenticated,
      isAccount,
      readText("AWS_SHARED_CREDENTIALS_FILE"),
      match(
        /\[wrong\]\naws_access_key_id = GOOD2\naws_secret_access_key = SECRET2\n/
      )
    ));

  it("uses the keys of the environment without a profile", () =>
    pipe(
      {},
      tap(() => {
        process.env.AWS_ACCESS_KEY_ID = "GOODENV";
        process.env.AWS_SECRET_ACCESS_KEY = "SECRET";
      }),
      tryCatch(isAuthenticated, undefined, () => removeVariables(KEYS)),
      isAccount,
      () => requests[0].authorization,
      match(/Credential=GOODENV\//)
    ));

  it("asks for the partition, the profile and the region", () =>
    pipe(
      { dirs: {} },
      answerWith(["aws", "flow", "eu-west-1"]),
      createProject,
      pick(["partition", "profile", "region"]),
      equal({ partition: "aws", profile: "flow", region: "eu-west-1" }),
      sentTo(["sts.us-east-1.amazonaws.com", "ec2.us-east-1.amazonaws.com"]),
      readText("AWS_CONFIG_FILE"),
      match(/\[profile flow\]\nregion = eu-west-1\n/)
    ));

  it("stops when the profile does not exist", () =>
    assert.rejects(
      pipe({ dirs: {} }, answerWith(["aws", "x"]), createProject),
      { message: "The config profile (x) could not be found" }
    ));
});
