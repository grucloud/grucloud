import assert from "node:assert";

import rubico from "rubico";
const { pipe, get, tap, filter, switchCase, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { isEmpty, find } = rubicoX;

import AxiosMaker from "@grucloud/core/AxiosMaker.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProject" });

export const createProject = async ({
  accessToken,
  projectName,
  projectId,
}) => {
  console.log(`Creating project ${projectName}, projectId: ${projectId}`);

  assert(projectName);
  const axiosProject = AxiosMaker({
    baseURL: `https://cloudresourcemanager.googleapis.com/v1/projects`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

  return pipe([
    () => axiosProject.get("/"),
    get("data.projects"),
    tap((projects) => {
      logger.debug(`Current projects: ${JSON.stringify(projects)}`);
    }),
    filter(eq(get("lifecycleState"), "ACTIVE")),
    find(eq(get("projectId"), projectId)),
    switchCase([
      isEmpty,
      pipe([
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
        }),
      ]),
      tap((project) => {
        console.log(`project ${projectId} already exist`);
      }),
    ]),
  ])();
};
