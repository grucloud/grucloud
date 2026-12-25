import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { CognitoIdentityServiceProviderUserPoolClient } from "../CognitoIdentityServiceProviderUserPoolClient.js";

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  compare: compareAws({})({}),
  ...CognitoIdentityServiceProviderUserPoolClient({}),
};

const hasDiff = ({ target, live }) =>
  spec.compare({
    ...spec,
    target: { ClientName: "my-client", ...target },
    live: { ClientName: "my-client", ...live },
    lives: [],
    config: {},
  }).hasDataDiff;

const toCode = spec.filterLive({});

const toFlowsCode = (flows) =>
  pipe({ ExplicitAuthFlows: flows }, toCode, get("ExplicitAuthFlows"));

const CUSTOM = "ALLOW_CUSTOM_AUTH";
const SRP = "ALLOW_USER_SRP_AUTH";
const REFRESH = "ALLOW_REFRESH_TOKEN_AUTH";
const PASSWORD = "ALLOW_USER_PASSWORD_AUTH";

const flows = (...ExplicitAuthFlows) => ({ ExplicitAuthFlows });

describe("Cognito UserPoolClient", () => {
  it("no update when the auth flows are in another order", () => {
    assert.equal(
      hasDiff({
        target: flows(CUSTOM, REFRESH, SRP),
        live: flows(CUSTOM, SRP, REFRESH),
      }),
      false
    );
  });

  it("no update between the default auth flows and no list", () => {
    assert.equal(
      hasDiff({ target: {}, live: flows(CUSTOM, SRP, REFRESH) }),
      false
    );
    assert.equal(
      hasDiff({ target: flows(CUSTOM, SRP, REFRESH), live: {} }),
      false
    );
  });

  it("updates when the auth flows change", () => {
    assert.equal(hasDiff({ target: flows(PASSWORD, REFRESH), live: {} }), true);
    assert.equal(
      hasDiff({
        target: flows(CUSTOM, SRP, REFRESH),
        live: flows(PASSWORD, REFRESH),
      }),
      true
    );
  });

  it("gencode leaves out the default auth flows", () => {
    assert.equal(toFlowsCode([CUSTOM, SRP, REFRESH]), undefined);
    assert.equal(toFlowsCode([SRP, REFRESH, CUSTOM]), undefined);
  });

  it("gencode sorts the other auth flows", () => {
    assert.deepEqual(toFlowsCode([PASSWORD, REFRESH]), [REFRESH, PASSWORD]);
  });

  it("gencode accepts a client without auth flows", () => {
    assert.deepEqual(toCode({ ClientName: "my-client" }), {
      ClientName: "my-client",
    });
  });
});
