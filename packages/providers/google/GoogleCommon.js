import assert from "node:assert";
import {
  eq,
  get,
  isEmpty,
  omit,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import urljoin from "url-join";
import { omitIfEmpty, compare } from "@grucloud/core/Common.js";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";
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

export const createAxiosMakerGoogle = ({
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
    (baseURL) =>
      AxiosMaker({
        baseURL,
        contentType,
        onHeaders: () => {
          const accessToken = config.accessToken();
          assert(accessToken, "accessToken not set");
          return {
            Authorization: `Bearer ${accessToken}`,
          };
        },
      })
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
        omitIfEmpty(["tags", "metadata.labels", "metadata"]),
        tap((params) => {
          assert(true);
        })
      ),
    }),
    tap((params) => {
      assert(true);
    })
  );

const toCommandError = (error) => {
  logger.info(`runGCloudCommand: ${JSON.stringify(error)}`);
  return { error };
};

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
        ({ stdout, stderr, code }) =>
          toCommandError({
            message: `command '${command}' failed`,
            stdout,
            stderr,
            code,
          })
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
