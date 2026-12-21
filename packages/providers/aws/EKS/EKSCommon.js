import assert from "node:assert";
import { and, eq, get, not, pipe, switchCase, tap } from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "EKSCluster" });
import { retryCall } from "@grucloud/core/Retry.js";
import { shellRun } from "@grucloud/core/utils/shellRun.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const waitForUpdate =
  ({ endpoint }) =>
  (params) =>
    pipe(
      tap((params) => {
        assert(endpoint);
      }),
      () =>
        ({
          name: `describeUpdate: ${JSON.stringify(params)}`,
          fn: pipe(
            () => params,
            tap((params) => {
              logger.debug(`describeUpdate:  ${JSON.stringify(params)}`);
            }),
            // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#describeUpdate-property
            endpoint().describeUpdate,
            get("update"),
            switchCase(
              eq(get("status"), "Failed"),
              pipe(
                () => `fail to update the cluster`,
                Error,
                (err) => Promise.reject(err)
              ),
              eq(get("status"), "Cancelled"),
              pipe(
                () => `cluster update cancelled`,
                Error,
                (err) => Promise.reject(err)
              ),
              eq(get("status"), "InProgress"),
              () => {
                logger.debug(`cluster InProgress`);
              },
              eq(get("status"), "Successful"),
              true,
              ({ status }) => {
                logger.debug(`cluster: not a known status: '${status}'`);
              }
            )
          ),
          config: { retryCount: 12 * 20, retryDelay: 5e3 },
        }), retryCall
    )();

export const kubeConfigUpdate = ({ name, config }) =>
  pipe(
    tap(() => {
      assert(name);
      assert(config);
      logger.debug(`kubeConfigUpdate: ${name}, region ${config.region}`);
    }),
    tap.if(
      not(() => process.env.CONTINUOUS_INTEGRATION),
      pipe(
        () =>
          `aws eks --region ${config.region} update-kubeconfig --name ${name}`,
        shellRun
      )
    )
  )();

export const kubeConfigRemove =
  ({ endpoint }) =>
  ({ arn }) =>
    pipe(
      tap(() => {
        //assert(arn);
        logger.debug(`kubeConfigRemove: ${arn}`);
      }),
      tap.if(
        and(
          not(() => process.env.CONTINUOUS_INTEGRATION),
          () => arn
        ),
        pipe(
          () =>
            `kubectl config delete-context ${arn}; kubectl config delete-cluster ${arn}`,
          shellRun
        )
      )
    )();
