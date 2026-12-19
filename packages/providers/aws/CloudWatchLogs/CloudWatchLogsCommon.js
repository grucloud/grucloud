import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get } = rubico;
import { omitIfEmpty } from "@grucloud/core/Common.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      tags: pipe([
        buildArn,
        (resourceArn) => ({ resourceArn }),
        endpoint().listTagsForResource,
        get("tags"),
      ]),
    }),
    omitIfEmpty(["tags"]),
  ]);

export const ignoreErrorCodes = ["ResourceNotFoundException"];

export const LogGroupNameManagedByOther = [
  "airflow-",
  "/aws/internet-monitor/",
  "/aws/amazonmq/broker/",
  "/aws/codebuild/",
  "aws/kendra/",
  "/aws/APIGW",
  "API-Gateway-Execution-Logs",
  "/aws/batch/job",
  "/aws/apigateway/",
  "/aws/lambda/",
  "/aws/ecs/",
  "/aws-glue/jobs/",
  "/ecs/",
  "/aws/rds/",
  "RDSOSMetrics",
  "/aws/apprunner",
  "/aws/cloudhsm/",
  "/aws/transfer/",
  "/aws/vendedlogs/RUMService",
];
