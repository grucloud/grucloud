import assert from "node:assert";
import { generateKeyPair } from "node:crypto";
import { before, describe, it, mock } from "node:test";
import { promisify } from "node:util";
import { callProp, get, pipe, switchCase, tap } from "riocuru";
import { GoogleProvider } from "../GoogleProvider.js";

// These tests need neither gcloud nor a Google account: fetch is a mock.
const setEnv = pipe(
  () => promisify(generateKeyPair)("rsa", { modulusLength: 2048 }),
  get("privateKey"),
  callProp("export", { type: "pkcs8", format: "pem" }),
  tap((private_key) => {
    process.env = {
      ...process.env,
      PATH: "",
      GRUCLOUD_OAUTH_SUBJECT: "",
      GRUCLOUD_OAUTH_TOKEN: "",
      GOOGLE_CREDENTIALS: JSON.stringify({
        private_key,
        private_key_id: "key-id",
        client_email: "grucloud@test.iam.gserviceaccount.com",
      }),
    };
  })
);

const mockFetch = () =>
  mock.method(
    globalThis,
    "fetch",
    pipe(
      switchCase(
        callProp("includes", "/token"),
        { access_token: "my-token" },
        { projectNumber: "1234" }
      ),
      Response.json
    )
  );

describe("Google start", function () {
  before(setEnv);
  before(mockFetch);

  it(
    "the config has the access token and the project number once started",
    pipe(
      () => ({
        config: () => ({ projectId: "test" }),
        createResources: () => [],
      }),
      GoogleProvider,
      tap(({ config }) => {
        assert.equal(config.accessToken(), undefined);
      }),
      tap(callProp("start", {})),
      get("config"),
      tap(({ accessToken, projectNumber }) => {
        assert.equal(accessToken(), "my-token");
        assert.equal(projectNumber(), "1234");
      })
    )
  );
});
