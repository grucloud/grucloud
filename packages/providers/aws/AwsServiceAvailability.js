import assert from "node:assert";
import { ssm, GetParametersByPath } from "@grucloud/aws-client-ssm";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { loadConfig } from "@grucloud/node-config-provider";
import fs from "node:fs/promises";
import path from "node:path";
import { assign, callProp, get, map, pipe, pluck, tap, when } from "riocuru";

const regionOf = loadConfig({
  environmentVariableSelector: get("AWS_REGION"),
  configFileSelector: get("region"),
});

const listParameters = (client) => (Path) =>
  pipe({ client, Path, data: [] }, listPages, pluck("Value"));

// Lists every page, following NextToken.
const listPages = (state) =>
  pipe(
    state,
    ({ client, Path, NextToken }) =>
      client(GetParametersByPath, { Path, NextToken }),
    (result) =>
      pipe(
        [...state.data, ...result.Parameters],
        when(
          () => result.NextToken,
          (data) =>
            pipe(
              state,
              assign({ data: () => data, NextToken: () => result.NextToken }),
              listPages
            )
        )
      )
  );

const regionsPath = "/aws/service/global-infrastructure/regions";

const servicesIn = (list) => (region) =>
  pipe(
    region,
    (name) => `${regionsPath}/${name}/services`,
    list,
    callProp("sort", (a, b) => a.localeCompare(b)),
    (services) => ({ region, services })
  );

export const fetchServiceAvailability = pipe(
  () => regionOf(),
  (region) => ({
    region,
    credentials: fromNodeProviderChain(),
    endpoint: process.env.AWS_ENDPOINT_URL_SSM ?? process.env.AWS_ENDPOINT_URL,
  }),
  ssm,
  listParameters,
  (list) => pipe(regionsPath, list, map.pool(6, servicesIn(list))),
  callProp("sort", (a, b) => a.region.localeCompare(b.region))
);

export const saveFile =
  ({ filename }) =>
  (content) =>
    pipe(
      tap((params) => {
        assert(content);
        assert(filename);
      }),
      () => path.resolve(import.meta.dirname, filename),
      (filenameResolved) =>
        fs.writeFile(filenameResolved, JSON.stringify(content, null, 4))
    )();
