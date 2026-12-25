import { describe, it } from "node:test";
import assert from "assert";
import { isEmpty, or, pipe, tap } from "riocuru";
import os from "os";
import { injectAnswers } from "@grucloud/prompts";
import path from "path";
import { createProject } from "../../createProject.js";
import { promises as fs } from "fs";
const mkdtemp = (prefix) => fs.mkdtemp(prefix);

const runProject = ({ injects, commandOptions = {} }) =>
  pipe(
    tap(() => injectAnswers(injects)),
    () => path.join(os.tmpdir(), "gc-"),
    mkdtemp,
    (tempPath) =>
      createProject({
        programOptions: {
          workingDirectory: tempPath,
        },
      })(commandOptions)
  )();

const envValue = (key) => process.env[key]?.trim() ?? "";

const projectTest = (value) => ({
  skip: pipe(
    value,
    or(isEmpty, () => Boolean(process.env.CONTINUOUS_INTEGRATION))
  ),
});

describe("createProject", function () {
  const profile = envValue("AWS_PROFILE");
  const subscriptionId = envValue("AZURE_SUBSCRIPTION_ID");
  const projectId = envValue("GOOGLE_PROJECT_ID");

  it("createProject aws", projectTest(profile), () =>
    runProject({
      injects: ["aws", "aws-project-test", "aws", profile, "us-east-1"],
    })
  );

  it("createProject aws wrong profile", projectTest(profile), () =>
    assert.rejects(
      runProject({
        injects: ["aws", "aws-project-test", "aws", "wrong-profile"],
      }),
      /The config profile \(wrong-profile\) could not be found/
    )
  );

  it("createProject azure", projectTest(subscriptionId), () =>
    runProject({
      injects: [
        "azure",
        "azure-project-test",
        subscriptionId,
        "sp-test",
        "uksouth",
      ],
    })
  );

  it("createProject gcp", projectTest(projectId), () =>
    runProject({
      injects: [
        "google",
        "google-project-test",
        projectId,
        "us-central1",
        "us-central1-a",
      ],
    })
  );

  it("createProject k8s", projectTest(envValue("KUBECONFIG")), () =>
    runProject({ injects: ["k8s", "my-k8s-project"] })
  );
});
