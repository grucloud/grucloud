import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { createAwsResource } from "./AwsClient.js";

export const createAwsService = ({
  package: packageName,
  client,
  type,
  region,
  propertiesDefault,
  omitProperties,
  inferName,
  dependencies,
  isDefault,
  findDefault,
  cannotBeDeleted,
  managedByOther,
  filterLive,
  findName,
  findId,
  ignoreErrorCodes,
  ignoreErrorMessages,
  getById,
  getList,
  create,
  update,
  destroy,
  getByName,
  configDefault,
  compare,
  environmentVariables,
  ignoreResource,
  tagger = () => ({}),
  getEndpointConfig,
  onDeployed,
  findDependencies,
  ...other
}) =>
  pipe(
    tap((params) => {
      assert(other);
    }),
    () => ({
      type,
      propertiesDefault,
      omitProperties,
      inferName,
      dependencies,
      filterLive,
      compare,
      environmentVariables,
      ignoreResource,
      onDeployed,
      Client: pipe(
        ({ spec, config, getContext }) => ({
          getContext,
          getEndpointConfig,
          model: {
            package: packageName,
            client,
            region,
            getById,
            getList,
            create,
            update,
            destroy,
            ignoreErrorCodes,
            ignoreErrorMessages,
          },
          getById,
          spec,
          config,
          isDefault,
          cannotBeDeleted,
          managedByOther,
          findName,
          findId,
          getList,
          create,
          update,
          destroy,
          getByName,
          configDefault,
          findDependencies,
          ...tagger({ config }),
        }),
        createAwsResource
      ),
      findDefault,
      ...other,
    })
  )();
