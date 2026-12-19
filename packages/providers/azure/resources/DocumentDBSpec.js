import assert from "node:assert";
import rubico from "rubico";
const { pipe, eq, get, tap, map, or } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, callProp, last, identity } = rubicoX;

const group = "DocumentDB";

const SqlResourceSqlRoleDefinitionManagedByOther = () =>
  eq(get("properties.type"), "BuiltInRole");

export const fnSpecs = ({ config }) =>
  pipe([
    () => [
      {
        type: "SqlResourceSqlRoleDefinition",
        cannotBeDeleted: SqlResourceSqlRoleDefinitionManagedByOther,
        managedByOther: SqlResourceSqlRoleDefinitionManagedByOther,
      },
      //TODO not working with the defaults
      { type: "SqlResourceSqlContainer", propertiesDefaultArray: [] },
    ],
    map(defaultsDeep({ group })),
  ])();
