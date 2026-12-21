import assert from "node:assert";
import fs from "node:fs/promises";

import {
  all,
  assign,
  eq,
  find,
  get,
  identity,
  not,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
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

export const serviceAccountCreate = ({
  accessToken,
  projectId,
  serviceAccountName,
}) =>
  pipe(
    all({
      axios: pipe(
        () => ({ accessToken, projectId }),
        createAxiosServiceAccount
      ),
      serviceAccountEmail: pipe(
        () => ({
          serviceAccountName,
          projectId,
        }),
        ServiceAccountEmail
      ),
    }),
    tap(({ serviceAccountEmail }) => {
      console.log(`Creating service account ${serviceAccountEmail}`);
    }),
    ({ axios, serviceAccountEmail }) =>
      pipe(
        tap((xx) => {
          logger.debug("getting service accounts");
        }),
        () => "/",
        axios.get,
        get("data.accounts"),
        find(eq(get("email"), serviceAccountEmail)),
        tap((xx) => {
          logger.debug("serviceAccountCreate");
        }),
        switchCase(
          not(identity),
          pipe(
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
            }
          ),
          tap((account) => {
            logger.debug("service account already created");
          })
        )
      )()
  )();

export const serviceAccountDelete = ({
  accessToken,
  projectId,
  serviceAccountName,
}) =>
  pipe(
    all({
      axios: pipe(
        () => ({ accessToken, projectId }),
        createAxiosServiceAccount
      ),
      serviceAccountEmail: pipe(
        () => ({
          serviceAccountName,
          projectId,
        }),
        ServiceAccountEmail
      ),
    }),
    tap(({ serviceAccountEmail }) => {
      console.log(`Deleting service account ${serviceAccountEmail}`);
    }),
    ({ axios, serviceAccountEmail }) =>
      pipe(
        tap((xx) => {
          logger.debug("getting service accounts");
        }),
        () => "/",
        axios.get,
        get("data.accounts"),
        find(eq(get("email"), serviceAccountEmail)),
        tap((xx) => {
          logger.debug("serviceAccountDelete");
        }),
        switchCase(
          identity,
          pipe(
            tap((account) => {
              logger.debug(`deleting service account ${serviceAccountName}`);
            }),
            tryCatch(
              (account) => axios.delete(`/${account.uniqueId}`),
              switchCase(eq(get("response.status"), 404), undefined, (error) =>
                Promise.reject(error)
              )
            ),
            () => {
              console.log(`Service account ${serviceAccountEmail} deleted`);
            }
          ),
          tap(() => {
            console.log("service account already deleted");
          })
        )
      )()
  )();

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

const writeFileTo = (filePath) => (content) => fs.writeFile(filePath, content);

export const serviceAccountKeyCreate = ({
  accessToken,
  projectId,
  serviceAccountName,
  applicationCredentialsFile,
}) =>
  pipe(
    all({
      serviceAccountEmail: pipe(
        () => ({
          serviceAccountName,
          projectId,
        }),
        ServiceAccountEmail
      ),
    }),
    assign({
      axios: pipe(
        ({ serviceAccountEmail }) => ({
          accessToken,
          projectId,
          serviceAccountEmail,
        }),
        createAxiosServiceAccountKey
      ),
    }),
    ({ axios, serviceAccountEmail }) =>
      pipe(
        switchCase(
          tryCatch(
            pipe(
              () => fs.access(applicationCredentialsFile),
              () => false
            ),
            () => true
          ),
          pipe(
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
            writeFileTo(applicationCredentialsFile),
            tap((xx) => {
              logger.debug(
                `service account keys saved in ${applicationCredentialsFile}`
              );
            })
          ),
          tap(() => {
            console.log("Service account key already created");
          })
        )
      )()
  )();

export const serviceAccountKeyDelete = ({
  accessToken,
  projectId,
  serviceAccountName,
  applicationCredentialsFile,
}) =>
  pipe(
    all({
      serviceAccountEmail: pipe(
        () => ({
          serviceAccountName,
          projectId,
        }),
        ServiceAccountEmail
      ),
    }),
    assign({
      axios: pipe(
        ({ serviceAccountEmail }) => ({
          accessToken,
          projectId,
          serviceAccountEmail,
        }),
        createAxiosServiceAccountKey
      ),
    }),
    ({ axios, serviceAccountEmail }) =>
      pipe(
        switchCase(
          tryCatch(
            pipe(
              () => fs.access(applicationCredentialsFile),
              () => true
            ),
            () => false
          ),
          pipe(
            tap((xx) => {
              logger.debug(
                `delete service account keys for ${serviceAccountEmail}`
              );
            }),
            () => fs.readFile(applicationCredentialsFile, "utf-8"),
            JSON.parse,
            tap((content) => {
              logger.debug(`serviceAccountKeyDelete`);
            }),
            tryCatch(
              ({ private_key_id }) => axios.delete(`/${private_key_id}`),
              (error, { private_key_id }) => {
                logger.error(`error deleting key ${private_key_id}`);
              }
            ),
            tap((xx) => {
              logger.debug("service account keys deleted");
            }),
            () => fs.unlink(applicationCredentialsFile),
            tap((xx) => {
              console.log(
                `service account keys file '${applicationCredentialsFile}' deleted`
              );
            })
          ),
          tap(() => {
            console.log("Service account key already deleted");
          })
        )
      )()
  )();
