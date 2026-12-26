import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, includes, pipe } from "riocuru";
import { IVSChannel } from "../IVSChannel.js";

describe("IVS::Channel", () => {
  // srt: { endpoint, passphrase }, created by AWS
  it("does not write the SRT passphrase in resources.js", () =>
    pipe(IVSChannel({}), get("omitProperties"), includes("srt"), assert.ok));
});
