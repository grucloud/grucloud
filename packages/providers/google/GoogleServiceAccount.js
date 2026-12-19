import assert from "node:assert";
import fs from "node:fs/promises";

import rubico from "rubico";
const { pipe, get, tap, switchCase } = rubico;
import rubicoX from "rubico/x/index.js";
const { find } = rubicoX;
import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "GoogleServiceAccount",
});

import AxiosMaker from "@grucloud/core/AxiosMaker.js";
import { ServiceAccountEmail } from "./GoogleCommon.js";

const createAxiosServiceAccount = ({ accessToken, projectId }) =>
  AxiosMaker({
    baseURL: `https://iam.googleapis.com/v1/projects/${projectId}/serviceAccounts`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

export const serviceAccountCreate = async ({
  accessToken,
  projectId,
  serviceAccountName,
}) => {
  const axios = createAxiosServiceAccount({ accessToken, projectId });
  const serviceAccountEmail = ServiceAccountEmail({
    serviceAccountName,
    projectId,
  });

  console.log(`Creating service account ${serviceAccountEmail}`);

  return pipe([
    tap((xx) => {
      logger.debug("getting service accounts");
    }),
    () => axios.get("/"),
    get("data.accounts"),
    find((account) => account.email === serviceAccountEmail),
    tap((xx) => {
      logger.debug("serviceAccountCreate");
    }),
    switchCase([
      (account) => !account,
      pipe([
        () => {
          logger.debug(`creating service account ${serviceAccountName}`);
        },
        () =>
          axios.post("/", {
            accountId: serviceAccountName,
            serviceAccount: {
              displayName: `${serviceAccountName} service account`,
            },
          }),
        () => {
          logger.debug(`Service account ${serviceAccountEmail} created`);
        },
      ]),
      tap((account) => {
        logger.debug("service account already created");
      }),
    ]),
  ])();
};

export const serviceAccountDelete = async ({
  accessToken,
  projectId,
  serviceAccountName,
}) => {
  const axios = createAxiosServiceAccount({ accessToken, projectId });
  const serviceAccountEmail = ServiceAccountEmail({
    serviceAccountName,
    projectId,
  });

  console.log(`Deleting service account ${serviceAccountEmail}`);

  return pipe([
    tap((xx) => {
      logger.debug("getting service accounts");
    }),
    () => axios.get("/"),
    get("data.accounts"),
    find((account) => account.email === serviceAccountEmail),
    tap((xx) => {
      logger.debug("serviceAccountDelete");
    }),
    switchCase([
      (account) => account,
      pipe([
        tap((account) => {
          logger.debug(`deleting service account ${serviceAccountName}`);
        }),
        (account) =>
          axios.delete(`/${account.uniqueId}`).catch((error) => {
            if (error.response?.status !== 404) {
              throw error;
            }
          }),
        () => {
          console.log(`Service account ${serviceAccountEmail} deleted`);
        },
      ]),
      tap(() => {
        console.log("service account already deleted");
      }),
    ]),
  ])();
};

const createAxiosServiceAccountKey = ({
  accessToken,
  projectId,
  serviceAccountEmail,
}) =>
  AxiosMaker({
    baseURL: `https://iam.googleapis.com/v1/projects/${projectId}/serviceAccounts/${serviceAccountEmail}/keys`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

export const serviceAccountKeyCreate = async ({
  accessToken,
  projectId,
  serviceAccountName,
  applicationCredentialsFile,
}) => {
  const serviceAccountEmail = ServiceAccountEmail({
    serviceAccountName,
    projectId,
  });

  const axios = createAxiosServiceAccountKey({
    accessToken,
    projectId,
    serviceAccountEmail,
  });

  return pipe([
    switchCase([
      () =>
        fs
          .access(applicationCredentialsFile)
          .then(() => false)
          .catch(() => true),
      pipe([
        tap((xx) => {
          logger.debug(
            `creating service account keys for ${serviceAccountEmail}`
          );
        }),
        () => axios.post("/", {}),
        get("data"),
        tap((xx) => {
          logger.debug("service account keys created");
        }),
        ({ privateKeyData }) =>
          Buffer.from(privateKeyData, "base64").toString("utf-8"),
        (credentials) => fs.writeFile(applicationCredentialsFile, credentials),
        tap((xx) => {
          logger.debug(
            `service account keys saved in ${applicationCredentialsFile}`
          );
        }),
      ]),
      tap(() => {
        console.log("Service account key already created");
      }),
    ]),
  ])();
};

export const serviceAccountKeyDelete = async ({
  accessToken,
  projectId,
  serviceAccountName,
  applicationCredentialsFile,
}) => {
  const serviceAccountEmail = ServiceAccountEmail({
    serviceAccountName,
    projectId,
  });

  const axios = createAxiosServiceAccountKey({
    accessToken,
    projectId,
    serviceAccountEmail,
  });

  return pipe([
    switchCase([
      () =>
        fs
          .access(applicationCredentialsFile)
          .then(() => true)
          .catch(() => false),
      pipe([
        tap((xx) => {
          logger.debug(
            `delete service account keys for ${serviceAccountEmail}`
          );
        }),
        () => fs.readFile(applicationCredentialsFile, "utf-8"),
        (content) => JSON.parse(content),
        tap((content) => {
          logger.debug(`serviceAccountKeyDelete`);
        }),
        ({ private_key_id }) =>
          axios.delete(`/${private_key_id}`).catch((error) => {
            logger.error(`error deleting key ${private_key_id}`);
          }),
        tap((xx) => {
          logger.debug("service account keys deleted");
        }),
        () => fs.unlink(applicationCredentialsFile),
        tap((xx) => {
          console.log(
            `service account keys file '${applicationCredentialsFile}' deleted`
          );
        }),
      ]),
      tap(() => {
        console.log("Service account key already deleted");
      }),
    ]),
  ])();
};
