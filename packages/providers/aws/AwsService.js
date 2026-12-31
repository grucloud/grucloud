import assert from "node:assert";
import { createRequire } from "node:module";
import path from "node:path";
import { assign, filterOut, isIn, pipe, tap, uniq } from "riocuru";

import { createAwsResource } from "./AwsClient.js";

const require = createRequire(import.meta.url);

const toFieldsFile = (directory) => path.join(directory, "readOnlyFields.json");

// withReadOnlyFields(import.meta.dirname): gives to the resources of a service their fields in its
// readOnlyFields.json, which scripts/generateReadOnlyFields.js writes from the schema of AWS
export const withReadOnlyFields = pipe(toFieldsFile, require, ({ resources }) =>
  assign({ readOnlyFields: ({ type }) => resources?.[type] })
);

// The fields which are read-only on AWS, and the ones which are omitted for another reason
const toOmitProperties = ({ readOnlyFields, keepProperties, omitProperties }) =>
  pipe(
    readOnlyFields,
    filterOut(isIn(keepProperties)),
    (readOnly) => [...readOnly, ...omitProperties],
    uniq
  );

// What the scripts compare with the schemas
const toOperations = ({
  getById,
  create,
  update,
  tagger,
  configDefault,
  ...model
}) => ({
  model: { getById, ...model },
  create: create?.method,
  read: { method: getById?.method, field: getById?.getField },
  update: update?.method,
  tagger,
  configDefault,
});

export const createAwsService = ({
  package: packageName,
  client,
  type,
  region,
  propertiesDefault,
  omitProperties = [],
  readOnlyFields = [],
  // Read-only in the schema, but needed: to name the resource, or changed by another operation
  keepProperties = [],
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
  createReadOnly,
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
      omitProperties: toOmitProperties({
        readOnlyFields,
        keepProperties,
        omitProperties,
      }),
      operations: toOperations({
        package: packageName,
        ignoreErrorCodes,
        getById,
        getList,
        create,
        update,
        destroy,
        tagger,
        configDefault,
      }),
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
          createReadOnly,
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
