import assert from "node:assert";
import { before, describe, it, mock } from "node:test";
import { callProp, get, pipe, tap } from "riocuru";
import { AwsProvider } from "../AwsProvider.js";
import { mockRequests } from "./mockAws.js";

// These tests need no AWS account: the answers of STS are mocked, and no profile is read.
const setEnv = () => {
  process.env = {
    ...process.env,
    AWS_CONFIG_FILE: "/dev/null",
    AWS_SHARED_CREDENTIALS_FILE: "/dev/null",
    AWS_REGION: "us-east-1",
    AWS_ACCOUNT_ID: "111111111111",
    GRUCLOUD_ROLE_WEB_IDENTITY_ARN: "arn:aws:iam::123456789012:role/test",
    GRUCLOUD_OAUTH_SERVER: "",
    GRUCLOUD_OAUTH_TOKEN: "my-web-identity-token",
  };
};

const ANSWERS = {
  AssumeRoleWithWebIdentity:
    "<AssumeRoleWithWebIdentityResponse><AssumeRoleWithWebIdentityResult><Credentials><AccessKeyId>my-key-id</AccessKeyId><SecretAccessKey>my-secret</SecretAccessKey><SessionToken>my-session</SessionToken></Credentials></AssumeRoleWithWebIdentityResult></AssumeRoleWithWebIdentityResponse>",
  GetCallerIdentity:
    "<GetCallerIdentityResponse><GetCallerIdentityResult><Account>123456789012</Account></GetCallerIdentityResult></GetCallerIdentityResponse>",
};

// The role is assumed without a signature, then its credentials sign the next request.
const REQUESTS = [
  {
    host: "sts.us-east-1.amazonaws.com",
    action: "AssumeRoleWithWebIdentity",
    token: "my-web-identity-token",
    key: undefined,
  },
  {
    host: "sts.us-east-1.amazonaws.com",
    action: "GetCallerIdentity",
    token: null,
    key: "my-key-id",
  },
];

const toParams = (body) => new URLSearchParams(body);

const readRequest = ({ url, body, headers }) =>
  pipe(body, toParams, (params) => ({
    host: url.host,
    action: params.get("Action"),
    token: params.get("WebIdentityToken"),
    key: headers.authorization?.match(/Credential=([^/]+)/)[1],
  }));

const requests = [];

const answerSts = pipe(
  readRequest,
  tap((request) => {
    requests.push(request);
  }),
  ({ action }) => new Response(ANSWERS[action])
);

const mockSts = () => mockRequests({ t: { mock }, answer: answerSts });

describe("AWS start", function () {
  before(setEnv);
  before(mockSts);

  it(
    "the config has the account id and the role credentials once started",
    pipe(
      () => ({ config: () => ({}), createResources: () => [] }),
      AwsProvider,
      tap(({ config }) => {
        assert.equal(config.accountId(), "111111111111");
        assert.equal(config.credentials, undefined);
      }),
      tap(callProp("start", {})),
      get("config"),
      tap(({ accountId, credentials }) => {
        assert.equal(accountId(), "123456789012");
        assert.deepEqual(credentials, {
          accessKeyId: "my-key-id",
          secretAccessKey: "my-secret",
          sessionToken: "my-session",
        });
        assert.deepEqual(requests, REQUESTS);
      })
    )
  );
});
