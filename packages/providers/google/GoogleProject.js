import assert from "node:assert";

import { eq, filter, find, get, isEmpty, pipe, switchCase, tap } from "riocuru";

import HttpClient from "@grucloud/core/HttpClient.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProject" });

const httpClientProjectMaker = ({ accessToken }) =>
  HttpClient({
    baseURL: `https://cloudresourcemanager.googleapis.com/v1/projects`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

export const createProject = ({ accessToken, projectName, projectId }) =>
  pipe(
    tap(() => {
      console.log(`Creating project ${projectName}, projectId: ${projectId}`);
      assert(projectName);
    }),
    () => ({ accessToken }),
    httpClientProjectMaker,
    (httpClientProject) =>
      pipe(
        () => "/",
        httpClientProject.get,
        get("data.projects"),
        tap((projects) => {
          logger.debug(`Current projects: ${JSON.stringify(projects)}`);
        }),
        filter(eq(get("lifecycleState"), "ACTIVE")),
        find(eq(get("projectId"), projectId)),
        switchCase(
          isEmpty,
          pipe(
            tap(() => {
              logger.debug(
                `Creating project ${projectName}, projectId: ${projectId}`
              );
            }),
            () =>
              httpClientProject.post("/", {
                name: projectName,
                projectId,
              }),
            tap(() => {
              logger.debug(`project ${projectName} created`);
            })
          ),
          tap((project) => {
            console.log(`project ${projectId} already exist`);
          })
        )
      )()
  )();
