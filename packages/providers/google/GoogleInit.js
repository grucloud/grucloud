import assert from "node:assert";
import path from "node:path";

import rubico from "rubico";
const { tryCatch, pipe, tap, switchCase, fork } = rubico;
import rubicoX from "rubico/x/index.js";
const { isEmpty } = rubicoX;

import { convertError } from "@grucloud/core/Common.js";
import * as YAML from "@grucloud/core/cli/json2yaml.js";
import { createProjectGoogle } from "@grucloud/core/cli/providers/createProjectGoogle.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleInit" });

import {
  serviceAccountCreate,
  serviceAccountDelete,
  serviceAccountKeyCreate,
  serviceAccountKeyDelete,
} from "./GoogleServiceAccount.js";
import { createProject } from "./GoogleProject.js";
import { serviceEnable, serviceDisable } from "./GoogleService.js";
import { billingEnable, billingDisable } from "./GoogleBilling.js";
import { iamPolicyAdd, iamPolicyRemove } from "./GoogleIamPolicy.js";

import { getDefaultAccessToken } from "./GoogleCommon.js";

const servicesApiMapBase = {
  "cloudbilling.googleapis.com": {
    url: ({ projectId }) =>
      `https://cloudbilling.googleapis.com/v1/projects/${projectId}/billingInfo`,
  },
  "cloudresourcemanager.googleapis.com": {
    url: ({ projectId }) =>
      `https://cloudresourcemanager.googleapis.com/v1/projects/${projectId}/:getIamPolicy`,
    method: "POST",
  },
  //container.googleapis.com
  "iam.googleapis.com": {
    url: ({ projectId }) =>
      `https://iam.googleapis.com/v1/projects/${projectId}/serviceAccounts`,
  },
  "serviceusage.googleapis.com": {
    url: ({ projectId }) =>
      `https://storage.googleapis.com/storage/v1/b?project=${projectId}`,
  },
};
const servicesApiMapMain = {
  "compute.googleapis.com": {
    url: ({ projectId }) =>
      `https://compute.googleapis.com/compute/v1/projects/${projectId}/global/images`,
  },
  "dns.googleapis.com": {
    url: ({ projectId }) =>
      `https://dns.googleapis.com/dns/v1beta2/projects/${projectId}/managedZones`,
  },
  "run.googleapis.com": {
    url: ({ projectId, region }) =>
      `https://${region}-run.googleapis.com/apis/serving.knative.dev/v1/namespaces/${projectId}/services`,
  },
  /*"domains.googleapis.com": {
    url: ({ projectId }) =>
      `https://domains.googleapis.com/v1beta1/projects/${projectId}/locations/global/registrations`,
  },*/
};

export const init = ({
  gcloudConfig,
  projectId,
  projectName,
  region,
  applicationCredentialsFile,
  serviceAccountName,
  options,
  programOptions,
}) =>
  switchCase([
    () => gcloudConfig?.config,
    tryCatch(
      pipe([
        tap(() => {
          assert(region);
          assert(programOptions.workingDirectory);
        }),
        fork({
          dirs: () => ({
            destination: path.resolve(programOptions.workingDirectory),
          }),
        }),
        tap((params) => {
          assert(true);
        }),
        createProjectGoogle({}),
        () => {
          console.log(`Initializing project ${projectId}`);
        },
        () => getDefaultAccessToken(),
        switchCase([
          isEmpty,
          () => {
            console.error(
              `Cannot get default access token, run 'gcloud auth login' and try again`
            );
          },
          (accessToken) =>
            pipe([
              () => createProject({ projectName, projectId, accessToken }),
              () =>
                serviceEnable({
                  projectId,
                  region,
                  accessToken,
                  servicesApiMap: servicesApiMapBase,
                }),
              () => billingEnable({ projectId, accessToken }),
              () =>
                serviceAccountCreate({
                  projectId,
                  accessToken,
                  serviceAccountName,
                }),
              () => {
                console.log(
                  `Create and save credential file to ${applicationCredentialsFile}`
                );
              },
              () =>
                serviceAccountKeyCreate({
                  projectId,
                  projectName,
                  accessToken,
                  serviceAccountName,
                  applicationCredentialsFile,
                }),
              () => {
                console.log(`Update IAM policy`);
              },
              () =>
                iamPolicyAdd({
                  accessToken,
                  projectId,
                  serviceAccountName,
                }),
              () =>
                serviceEnable({
                  region,
                  projectId,
                  accessToken,
                  servicesApiMap: servicesApiMapMain,
                }),
              () => {
                console.log(`Project ${projectName} is now initialized`);
              },
            ])(),
        ]),
      ]),
      pipe([
        tap((error) => {
          assert(true);
        }),
        (error) => convertError({ error }),
        tap((error) => {
          console.error(YAML.stringify(error));
        }),
        (error) => {
          throw error;
        },
      ])
    ),
    () => {
      console.error(`gcloud is not installed, setup aborted`);
    },
  ])();

export const unInit = async ({
  gcloudConfig,
  projectId,
  projectName,
  applicationCredentialsFile,
  serviceAccountName,
  options = {},
}) => {
  if (!gcloudConfig.config) {
    console.error(`gcloud is not installed, setup aborted`);
    return;
  }
  console.log(`De-initializing project ${projectId}`);
  const accessToken = getDefaultAccessToken();
  if (!accessToken) {
    logger.debug(
      `cannot get default access token, run 'gcloud auth login' and try again`
    );
    return;
  }

  await iamPolicyRemove({
    accessToken,
    projectId,
    serviceAccountName,
  });

  if (options.serviceAccountDelete) {
    await serviceAccountKeyDelete({
      projectId,
      projectName,
      accessToken,
      serviceAccountName,
      applicationCredentialsFile,
    });

    await serviceAccountDelete({
      projectId,
      accessToken,
      serviceAccountName,
    });
  }
  //await billingDisable({ projectId, accessToken });
  //await removeProject({ projectName, projectId, accessToken });
  if (options.servicesDelete) {
    await serviceDisable({
      projectId,
      accessToken,
      servicesApiMap: servicesApiMapMain,
    });
  }
  console.log(`Project is now un-initialized`);
};
