import assert from "node:assert";

import { eq, filter, find, get, isEmpty, pipe, switchCase, tap } from "riocuru";

import AxiosMaker from "@grucloud/core/AxiosMaker.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProject" });

const axiosProjectMaker = ({ accessToken }) =>
  AxiosMaker({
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
    axiosProjectMaker,
    (axiosProject) =>
      pipe(
        () => "/",
        axiosProject.get,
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
              axiosProject.post("/", {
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
