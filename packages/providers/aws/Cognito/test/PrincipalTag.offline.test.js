import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { keys, pipe } from "riocuru";
import { CognitoIdentityIdentityPoolProviderPrincipalTag } from "../CognitoIdentityIdentityPoolProviderPrincipalTag.js";

const { filterLive } = CognitoIdentityIdentityPoolProviderPrincipalTag({});

describe("Cognito IdentityPoolProviderPrincipalTag", () => {
  // AWS and the AWS Emulator do not return the keys in the same order
  it("gencode sorts the keys", () =>
    pipe(
      { UseDefaults: true, PrincipalTags: { client: "aud" } },
      filterLive({}),
      keys,
      (actual) => {
        assert.deepEqual(actual, ["PrincipalTags", "UseDefaults"]);
      }
    ));
});
