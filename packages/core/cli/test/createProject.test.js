import assert from "assert";
import { pipe, tap, tryCatch } from "riocuru";
import os from "os";
import prompts from "prompts";
import path from "path";
import { createProject } from "../createProject.js";
import { promises as fs } from "fs";
const mkdtemp = (prefix) => fs.mkdtemp(prefix);

const runProject = ({ injects, commandOptions = {} }) =>
  tryCatch(
    pipe(
      tap(() => prompts.inject(injects)),
      () => path.join(os.tmpdir(), "gc-"),
      mkdtemp,
      (tempPath) =>
        createProject({
          programOptions: {
            workingDirectory: tempPath,
          },
        })(commandOptions)
    ),
    (error) => {
      throw error;
    }
  )();

describe("createProject", function () {
  before(async function () {
    if (process.env.CONTINUOUS_INTEGRATION) {
      this.skip();
    }
  });
  it("createProject aws", async function () {
    const profile = process.env.AWS_PROFILE?.trim();
    if (!profile) this.skip();
    await runProject({
      injects: ["aws", "aws-project-test", "aws", profile, "us-east-1"],
    });
  });
  it("createProject aws wrong profile", async function () {
    if (!process.env.AWS_PROFILE?.trim()) this.skip();
    try {
      await runProject({
        commandOptions: {},
        injects: ["aws", "aws-project-test", "aws", "wrong-profile"],
      });
      assert(false, "shoud not be here");
    } catch (error) {
      assert(
        error.includes("The config profile (wrong-profile) could not be found")
      );
    }
  });
  it("createProject azure", async function () {
    const subscriptionId = process.env.AZURE_SUBSCRIPTION_ID?.trim();
    if (!subscriptionId) this.skip();
    await runProject({
      injects: [
        "azure",
        "azure-project-test",
        subscriptionId,
        "sp-test",
        "uksouth",
      ],
    });
  });
  it("createProject gcp", async function () {
    const projectId = process.env.GOOGLE_PROJECT_ID?.trim();
    if (!projectId) this.skip();
    await runProject({
      injects: [
        "google",
        "google-project-test",
        projectId,
        "us-central1",
        "us-central1-a",
      ],
    });
  });
  it("createProject k8s", async function () {
    if (!process.env.KUBECONFIG?.trim()) this.skip();
    await runProject({
      injects: ["k8s", "my-k8s-project"],
    });
  });
});
