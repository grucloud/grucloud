import assert from "node:assert";
import path from "node:path";
import rubico from "rubico";
const { map, pipe, tap, tryCatch } = rubico;
import { main } from "../k8s-manifest2code.js";
describe("K8sManifest2Code", function () {
  before(async function () {});

  after(async function () {});
  it("dashboad", async () => {
    await main({
      input: path.resolve(import.meta.dirname, "web-ui-dashboard.yaml"),
      output: path.resolve(
        import.meta.dirname,
        "web-ui-dashboard-resources.js"
      ),
    });
  });
});
