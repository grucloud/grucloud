import assert from "node:assert";
import {
  callProp,
  defaultsDeep,
  eq,
  get,
  identity,
  last,
  map,
  or,
  pipe,
  tap,
} from "riocuru";

const group = "DocumentDB";

const SqlResourceSqlRoleDefinitionManagedByOther = () =>
  eq(get("properties.type"), "BuiltInRole");

export const fnSpecs = ({ config }) =>
  pipe(
    () => [
      {
        type: "SqlResourceSqlRoleDefinition",
        cannotBeDeleted: SqlResourceSqlRoleDefinitionManagedByOther,
        managedByOther: SqlResourceSqlRoleDefinitionManagedByOther,
      },
      //TODO not working with the defaults
      { type: "SqlResourceSqlContainer", propertiesDefaultArray: [] },
    ],
    map(defaultsDeep({ group }))
  )();
