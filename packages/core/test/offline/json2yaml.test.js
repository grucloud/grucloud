import { describe, it } from "node:test";
import assert from "assert";
import { replacerCredentials, hiddenCredentials } from "../../tos.js";
import * as YAML from "../../cli/json2yaml.js";
const properties = {
  storageProfile: {
    imageReference: {
      offer: "UbuntuServer",
      publisher: "Canonical",
    },
  },
};

const propertiesToYaml = `storageProfile:
  imageReference:
    offer: UbuntuServer
    publisher: Canonical
`;

describe("replacerCredentials", function () {
  it("replacerCredentials ok", function () {
    assert.equal(
      replacerCredentials("adminPassword", "password"),
      hiddenCredentials
    );
  });
  it("YAML.stringify password", function () {
    YAML.stringify({ properties: { adminPassword: "aaaaaaaa" } });
  });
  it("replacerCredentials accessToken", function () {
    assert.equal(replacerCredentials("accessToken", "aaaa"), hiddenCredentials);
  });
  it("replacerCredentials disablePasswordAuthentication", function () {
    assert.equal(
      replacerCredentials("disablePasswordAuthentication", true),
      true
    );
  });
  it("YAML.stringify object", function () {
    assert.equal(YAML.stringify(properties), propertiesToYaml);
  });

  it("YAML.stringify corner case", function () {
    const result = YAML.stringify({
      key1: undefined,
      // eslint-disable-next-line no-dupe-keys
      key1: null,
      arr: [],
      fn: () => undefined,
    });
    console.log(result);
  });
  it("YAML.stringify undefined", function () {
    const result = YAML.stringify(undefined);
    console.log(result);
  });

  it("YAML.stringify undefined in array", function () {
    const result = YAML.stringify([undefined]);
    console.log(result);
  });
});
