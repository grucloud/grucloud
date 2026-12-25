import assert from "node:assert";
import { before, describe, it, mock } from "node:test";
import { STSClient } from "@aws-sdk/client-sts";
import { callProp, eq, get, pipe, switchCase, tap } from "riocuru";
import { AwsProvider } from "../AwsProvider.js";

// These tests need no AWS account: the STS client is a mock, and no profile is read.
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

const mockSts = () =>
  mock.method(
    STSClient.prototype,
    "send",
    pipe(
      switchCase(
        eq(get("constructor.name"), "AssumeRoleWithWebIdentityCommand"),
        pipe(
          tap(({ input }) => {
            assert.equal(input.WebIdentityToken, "my-web-identity-token");
          }),
          () => ({
            Credentials: {
              AccessKeyId: "my-key-id",
              SecretAccessKey: "my-secret",
              SessionToken: "my-session",
            },
          })
        ),
        { Account: "123456789012" }
      ),
      (result) => Promise.resolve(result)
    )
  );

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
      })
    )
  );
});
