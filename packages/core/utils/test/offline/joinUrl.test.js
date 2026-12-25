import assert from "node:assert/strict";
import { it } from "node:test";
import { joinUrl } from "../../joinUrl.js";

const base = "https://example.org/proxy/v1";
const api = joinUrl(base);

it("keeps the API prefix across slash boundaries", function () {
  assert.equal(api("/pods"), `${base}/pods`);
  assert.equal(joinUrl(`${base}/`)("pods"), `${base}/pods`);
  assert.equal(joinUrl(`${base}///`)("///pods/"), `${base}/pods/`);
});

it("keeps the base path for empty and query-only references", function () {
  assert.equal(api(""), base);
  assert.equal(api("?page=2"), `${base}?page=2`);
});

it("escapes spaces without re-encoding selectors or changing query delimiters", function () {
  assert.equal(
    api("/a b?label=a%3Db&next=x?y#part"),
    `${base}/a%20b?label=a%3Db&next=x?y#part`
  );
});

it("treats network and absolute URL references as provider paths", function () {
  assert.equal(api("//other.example/path"), `${base}/other.example/path`);
  assert.equal(
    api("https://other.example/path"),
    `${base}/https://other.example/path`
  );
});
