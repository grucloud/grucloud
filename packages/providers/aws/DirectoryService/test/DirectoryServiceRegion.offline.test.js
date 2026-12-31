import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, identity, includes, pipe } from "riocuru";
import { readOmitted } from "../../omittedTester.js";
import { DirectoryServiceRegion } from "../DirectoryServiceRegion.js";
import createDirectoryService from "../DirectoryServiceSpec.js";

const spec = DirectoryServiceRegion();

const PRIMARY = { RegionName: "us-east-1", RegionType: "Primary" };

const ADDITIONAL = { RegionName: "us-west-2", RegionType: "Additional" };

const filterRegions = (regions) =>
  pipe(
    { client: { getListWithParent: identity }, config: {} },
    spec.getList,
    ({ transformListPost }) => transformListPost({}),
    applyTo(regions)
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("DirectoryService::Region", () => {
  // It comes with the directory: AWS refuses to add it
  it("does not list the primary region", () =>
    pipe([PRIMARY, ADDITIONAL], filterRegions, assertEqual([ADDITIONAL])));

  it("names the settings of the VPC as the API does", () =>
    pipe(
      { RegionName: "us-west-2", VpcSettings: { VpcId: "vpc-1" } },
      spec.create.filterPayload,
      assertEqual({ RegionName: "us-west-2", VPCSettings: { VpcId: "vpc-1" } })
    ));

  it("does not write the dates", () =>
    pipe(
      { createSpecs: createDirectoryService, type: "Region" },
      readOmitted,
      get("omitProperties"),
      includes("LaunchTime"),
      assertEqual(true)
    ));
});
