import assert from "node:assert";
import path from "node:path";
import { describe, it } from "node:test";
import { map, pipe, tap, tryCatch } from "riocuru";
import { main } from "../k8s-manifest2code.js";
describe("K8sManifest2Code", function () {
  it("dashboad", () =>
    main({
      input: path.resolve(import.meta.dirname, "web-ui-dashboard.yaml"),
      output: path.resolve(
        import.meta.dirname,
        "web-ui-dashboard-resources.js"
      ),
    }));
});
