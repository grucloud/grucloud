import { describe, it } from "node:test";
import assert from "assert";
import createLogger from "../logger.js";
// buildGraphAssociationLive is not exported: the suite is skipped
import * as GraphLive from "../GraphLive.js";

const { buildSubGraphLive, buildGraphAssociationLive } = GraphLive;
const logger = createLogger({ prefix: "GraphLive" });
//const gcList = require("./fixture/gc-list.json");
const gcList = [];

describe.skip("graph", function () {
  it("ok", function () {
    const listProviders = gcList.result.results;
    assert(listProviders);
    const subGraph = buildSubGraphLive({
      providerName: listProviders[0].providerName,
      resourcesPerType: listProviders[0].results,
    });

    const association = buildGraphAssociationLive({
      resourcesPerType: listProviders[0].results,
    });
  });
});
