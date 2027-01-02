import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LexModelsV2BotAlias } from "../LexModelsV2BotAlias.js";

const managedByOther = LexModelsV2BotAlias().managedByOther();

describe("LexModelsV2 BotAlias", () => {
  it("leaves the test alias to AWS", () =>
    assert.equal(
      managedByOther({
        botAliasName: "TestBotAlias",
        botAliasId: "TSTALIASID",
      }),
      true
    ));

  it("manages the other aliases", () =>
    assert.equal(
      managedByOther({ botAliasName: "prod", botAliasId: "ABCDEFGHIJ" }),
      false
    ));
});
