import assert from "node:assert/strict";
import { it } from "node:test";
import { forEach, map, pipe } from "riocuru";
import { countOf, plural, singular } from "../pluralize.js";

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const convertsTo = (convert) => (expected) => (word) =>
  assert.equal(convert(word), expected);

// Each pair converts both ways, and a word already in the wanted form is kept.
pipe(
  [
    ["disk", "disks"],
    ["ResourceGroup", "ResourceGroups"],
    ["virtualHubRouteTableV2", "virtualHubRouteTableV2s"],
    ["natGateway", "natGateways"],
    ["userAssignedIdentity", "userAssignedIdentities"],
    ["FirewallPolicy", "FirewallPolicies"],
    ["PublicIPAddress", "PublicIPAddresses"],
    ["publicIpPrefix", "publicIpPrefixes"],
    ["patch", "patches"],
    ["publicKeyHash", "publicKeyHashes"],
    ["backupStatus", "backupStatuses"],
    ["functionAlias", "functionAliases"],
    ["database", "databases"],
  ],
  forEach(([one, many]) =>
    it(`converts "${one}" and "${many}"`, () => {
      pipe([one, many], forEach(convertsTo(plural)(many)));
      pipe([one, many], forEach(convertsTo(singular)(one)));
    })
  )
);

it("treats data as the plural of datum", () => {
  assert.equal(plural("metadata"), "metadata");
  assert.equal(singular("metadata"), "metadatum");
});

it("counts words", () =>
  pipe(
    [0, 1, 2],
    map(countOf("resource")),
    deepEqualTo(["0 resources", "1 resource", "2 resources"])
  ));
