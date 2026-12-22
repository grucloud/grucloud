import assert from "node:assert";
import {
  eq,
  get,
  isEmpty,
  objOf,
  omit,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import urljoin from "url-join";
import { omitIfEmpty, compare } from "@grucloud/core/Common.js";
import HttpClient from "@grucloud/core/HttpClient.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleCommon" });
import shell from "shelljs";

export const buildLabel = ({
  managedByKey,
  stageTagKey,
  managedByValue,
  stage,
}) => ({
  [managedByKey]: managedByValue,
  [stageTagKey]: stage,
});

export const createHttpClientGoogle = ({
  baseURL = "",
  url = "",
  config,
  contentType,
}) =>
  pipe(
    tap((params) => {
      assert(baseURL);
    }),
    () => urljoin(baseURL, url),
    (baseURL) => ({
      baseURL,
      contentType,
      onHeaders: pipe(
        () => config.accessToken(),
        tap((accessToken) => {
          assert(accessToken, "accessToken not set");
        }),
        (accessToken) => ({
          Authorization: `Bearer ${accessToken}`,
        })
      ),
    }),
    HttpClient
  )();

export const compareGoogle = ({ filterAll, filterTarget, filterLive } = {}) =>
  pipe(
    compare({
      filterAll,
      filterTarget,
      filterTargetDefault: pipe(
        omit(["kind", "name", "zone", "metadata.name", "metadata.kind"]),
        omitIfEmpty(["metadata"])
      ),
      filterLive,
      filterLiveDefault: pipe(
        omit([
          "kind",
          "selfLink",
          "id",
          "creationTimestamp",
          "selfLink",
          "status",
          "fingerprint",
          "lastStartTimestamp",
          "metageneration",
          "etag",
          "timeCreated",
          "iamConfiguration",
          "projectNumber",
          "locationType",
          "iam",
          "updated",
          "metadata.kind",
          "metadata.fingerprint",
          "metadata.name",
          "metadata.namespace",
          "metadata.selfLink",
          "metadata.uid",
          "metadata.resourceVersion",
          "metadata.generation",
          "metadata.creationTimestamp",
          "tags.fingerprint",
          "name",
        ]),
        omitIfEmpty(["tags", "metadata.labels", "metadata"])
      ),
    })
  );

const toCommandError = pipe(
  tap((error) => {
    logger.info(`runGCloudCommand: ${JSON.stringify(error)}`);
  }),
  objOf("error")
);

// Synchronous: shell.exec runs the command before returning.
const runGCloudCommand = tryCatch(
  ({ command }) =>
    pipe(
      tap(() => {
        logger.debug(`runGCloudCommand: ${command}`);
      }),
      () => shell.exec(command, { silent: true }),
      switchCase(
        eq(get("code"), 0),
        pipe(
          get("stdout"),
          JSON.parse,
          tap((config) => {
            logger.debug(
              `runGCloudCommand: '${command}' result: ${JSON.stringify(config)}`
            );
          })
        ),
        pipe(
          ({ stdout, stderr, code }) => ({
            message: `command '${command}' failed`,
            stdout,
            stderr,
            code,
          }),
          toCommandError
        )
      )
    )(),
  toCommandError
);

export { runGCloudCommand };

const getDefaultAccessToken = pipe(
  () => ({
    command: "gcloud auth print-access-token --format json",
  }),
  runGCloudCommand,
  switchCase(
    get("error"),
    pipe(
      () => ({
        command: "gcloud auth login",
      }),
      runGCloudCommand,
      get("error"),
      switchCase(
        isEmpty,
        () => getDefaultAccessToken(),
        (error) => Promise.reject(error)
      )
    ),
    pipe(
      get("token"),
      tap((token) => {
        assert(token, `no token`);
      })
    )
  )
);

export { getDefaultAccessToken };

export const ServiceAccountEmail = ({ serviceAccountName, projectId }) =>
  `${serviceAccountName}@${projectId}.iam.gserviceaccount.com`;
