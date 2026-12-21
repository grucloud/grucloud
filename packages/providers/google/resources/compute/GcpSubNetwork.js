import assert from "node:assert";
import { defaultsDeep, eq, get, pipe, prepend, tap } from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";
import GoogleClient from "../../GoogleClient.js";
import {
  GCP_COMPUTE_BASE_URL,
  findDependenciesNetwork,
} from "./GcpComputeCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpSubNetwork" });
import { tos } from "@grucloud/core/tos.js";

const isDefault = () => eq(get("name"), "default");

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      findDependenciesNetwork({
        live,
        lives,
        providerName: config.providerName,
      }),
    ];

const configDefault = ({ config }) =>
  pipe(
    tap(({ name, properties, dependencies }) => {
      logger.debug(`configDefault ${tos({ properties, dependencies })}`);
      assert(
        dependencies.network,
        `SubNetwork '${name}' is missing the 'network' dependency`
      );
    }),
    ({ name, properties, dependencies: { network } }) =>
      pipe(
        properties,
        defaultsDeep({
          name,
          description: config.managedByDescription,
          network: getField(network, "selfLink"),
        })
      ),
    tap((config) =>
      pipe(
        () => ({ config }),
        tos,
        prepend("configDefault "),
        logger.debug
      )()
    )
  );

// https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks
export const GcpSubNetwork = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.region);
  }),
  ({ spec, config }) => ({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${config.projectId}/regions/${config.region}/subnetworks`,
    config,
    configDefault: configDefault({ config }),
    isDefault,
    cannotBeDeleted: isDefault,
    managedByOther: isDefault,
    findDependencies: findDependencies({ config }),
  }),
  GoogleClient
);
