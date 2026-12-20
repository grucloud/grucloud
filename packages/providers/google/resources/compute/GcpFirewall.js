import assert from "node:assert";
import { defaultsDeep, eq, get, pipe, tap } from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";
import GoogleClient from "../../GoogleClient.js";
import {
  GCP_COMPUTE_BASE_URL,
  findDependenciesNetwork,
} from "./GcpComputeCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpFirewall" });
import { tos } from "@grucloud/core/tos.js";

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
    tap(({ properties, dependencies }) =>
      logger.debug(`configDefault ${tos({ properties, dependencies })}`)
    ),
    ({ name, properties, dependencies: { network } }) =>
      pipe(
        properties,
        defaultsDeep({
          name,
          description: config.managedByDescription,
          ...(network && { network: getField(network, "selfLink") }),
        })
      ),
    tap((config) => logger.debug(`configDefault ${tos({ config })}`))
  );

// https://cloud.google.com/compute/docs/reference/rest/v1/firewalls
export const GcpFirewall = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/firewalls`,
      config,
      configDefault: configDefault({ config }),
      findDependencies: findDependencies({ config }),
      cannotBeDeleted: () => eq(get("name"), "default"),
    })
);
