import assert from "assert";
import { callProp, get, isEmpty, pipe, tap, tryCatch } from "riocuru";
import os from "os";
import prompts from "prompts";
import path from "path";
import { createProject } from "../createProject.js";
import { promises as fs } from "fs";
const mkdtemp = (prefix) => fs.mkdtemp(prefix);

const runProject = ({ injects, commandOptions = {} }) =>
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
  )();

describe("createProject", function () {
  before(function () {
    pipe(
      process.env,
      tap.if(get("CONTINUOUS_INTEGRATION"), () => {
        this.skip();
      })
    );
  });
  it("createProject aws", function () {
    return pipe(
      process.env,
      get("AWS_PROFILE", ""),
      callProp("trim"),
      tap.if(isEmpty, () => {
        this.skip();
      }),
      (profile) => ({
        injects: ["aws", "aws-project-test", "aws", profile, "us-east-1"],
      }),
      runProject
    );
  });
  it("createProject aws wrong profile", function () {
    return pipe(
      process.env,
      get("AWS_PROFILE", ""),
      callProp("trim"),
      tap.if(isEmpty, () => {
        this.skip();
      }),
      () => ({
        commandOptions: {},
        injects: ["aws", "aws-project-test", "aws", "wrong-profile"],
      }),
      tryCatch(
        pipe(
          runProject,
          tap(() => {
            assert(false, "shoud not be here");
          })
        ),
        (error) => {
          assert(
            error.includes(
              "The config profile (wrong-profile) could not be found"
            )
          );
        }
      )
    );
  });
  it("createProject azure", function () {
    return pipe(
      process.env,
      get("AZURE_SUBSCRIPTION_ID", ""),
      callProp("trim"),
      tap.if(isEmpty, () => {
        this.skip();
      }),
      (subscriptionId) => ({
        injects: [
          "azure",
          "azure-project-test",
          subscriptionId,
          "sp-test",
          "uksouth",
        ],
      }),
      runProject
    );
  });
  it("createProject gcp", function () {
    return pipe(
      process.env,
      get("GOOGLE_PROJECT_ID", ""),
      callProp("trim"),
      tap.if(isEmpty, () => {
        this.skip();
      }),
      (projectId) => ({
        injects: [
          "google",
          "google-project-test",
          projectId,
          "us-central1",
          "us-central1-a",
        ],
      }),
      runProject
    );
  });
  it("createProject k8s", function () {
    return pipe(
      process.env,
      get("KUBECONFIG", ""),
      callProp("trim"),
      tap.if(isEmpty, () => {
        this.skip();
      }),
      () => ({
        injects: ["k8s", "my-k8s-project"],
      }),
      runProject
    );
  });
});
