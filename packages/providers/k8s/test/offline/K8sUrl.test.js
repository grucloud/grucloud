import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { joinDeleteUrl, joinServerUrl } from "../../K8sCommon.js";

const server = "https://example.org/clusters/demo";
const kubeConfig = () => ({
  "current-context": "demo",
  clusters: [{ name: "demo", cluster: { server } }],
});

describe("Kubernetes API URLs", function () {
  it("keeps the cluster prefix and encoded label selector", function () {
    const pods = joinServerUrl(kubeConfig);
    assert.equal(
      pods("/api/v1/pods?labelSelector=app%3Ddemo"),
      `${server}/api/v1/pods?labelSelector=app%3Ddemo`
    );
  });

  it("adds a single grace period without dropping other delete parameters", function () {
    const remove = joinDeleteUrl(kubeConfig);
    assert.equal(
      remove("/pods/demo"),
      `${server}/pods/demo?gracePeriodSeconds=10`
    );
    assert.equal(
      remove("/pods/demo?dryRun=All&gracePeriodSeconds=0"),
      `${server}/pods/demo?dryRun=All&gracePeriodSeconds=10`
    );
  });
});
