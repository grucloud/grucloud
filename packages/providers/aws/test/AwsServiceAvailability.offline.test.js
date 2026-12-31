import assert from "node:assert/strict";
import { test } from "node:test";
import { filter, get, join, pipe, tap } from "riocuru";
import { fetchServiceAvailability } from "../AwsServiceAvailability.js";

const root = "/aws/service/global-infrastructure/regions";
const pages = {
  [root]: { Parameters: [{ Value: "us-west-2" }], NextToken: "more" },
  [`${root}/more`]: { Parameters: [{ Value: "eu-west-1" }] },
  [`${root}/us-west-2/services`]: {
    Parameters: [{ Value: "s3" }],
    NextToken: "next",
  },
  [`${root}/us-west-2/services/next`]: { Parameters: [{ Value: "ec2" }] },
  [`${root}/eu-west-1/services`]: { Parameters: [{ Value: "sts" }] },
};

const answer = (...[url, { body, headers }]) =>
  pipe(
    body,
    tap(() => {
      assert.equal(url.hostname, "ssm.example.org");
      assert.match(headers.authorization, /Credential=TEST\//);
      assert.equal(headers["x-amz-target"], "AmazonSSM.GetParametersByPath");
    }),
    JSON.parse,
    ({ Path, NextToken }) =>
      pipe([Path, NextToken], filter(Boolean), join("/"), (key) =>
        pipe(pages, get([key]))
      ),
    Response.json.bind(Response)
  );

test("lists all region and service pages and sorts both levels", (context) =>
  pipe(
    tap(() => {
      context.mock.property(process, "env", {
        AWS_REGION: "us-east-1",
        AWS_ACCESS_KEY_ID: "TEST",
        AWS_SECRET_ACCESS_KEY: "secret",
        AWS_ENDPOINT_URL_SSM: "https://ssm.example.org",
      });
      context.mock.method(globalThis, "fetch", answer);
    }),
    fetchServiceAvailability,
    (regions) =>
      assert.deepEqual(regions, [
        { region: "eu-west-1", services: ["sts"] },
        { region: "us-west-2", services: ["ec2", "s3"] },
      ])
  )());
