import { createRequire } from "node:module";
import {
  applyTo,
  filterOut,
  first,
  get,
  identity,
  isPlainObject,
  map,
  or,
  pipe,
  prepend,
  switchCase,
  tryCatch,
} from "riocuru";

const require = createRequire(import.meta.url);

// The fields that the version of the AWS SDK which gc used did not give: they would be
// differences in a plan. "Subnets.Type" is only the Type of Subnets.
const NEW_FIELDS = require("./newFields.json");

const toPackage = (service) => `@grucloud/aws-client-${service}/v3`;

// "sns" => true when @grucloud/aws-client-sns is installed: it replaces @aws-sdk/client-sns.
export const hasOwnClient = tryCatch(
  pipe(toPackage, require.resolve, Boolean),
  () => false
);

// "sns" => the package with the classes of the client
export const findClientPackage = switchCase(
  hasOwnClient,
  toPackage,
  prepend("@aws-sdk/client-")
);

const isNew = ({ fields, parent }) =>
  pipe(
    first,
    or(
      (name) => fields.has(name),
      (name) => fields.has(`${parent}.${name}`)
    )
  );

const omitFields = (fields) => (parent) =>
  switchCase(
    Array.isArray,
    map((value) => omitFields(fields)(parent)(value)),
    isPlainObject,
    pipe(
      Object.entries,
      filterOut(isNew({ fields, parent })),
      map(([name, value]) => [name, omitFields(fields)(name)(value)]),
      Object.fromEntries
    ),
    identity
  );

// "sns" => the output of an operation => the output without the new fields
export const omitNewFields = (service) =>
  pipe(
    NEW_FIELDS,
    get([service], []),
    (names) => new Set(names),
    omitFields,
    // The fields of the output itself have no parent: ".ConfigSha256"
    applyTo("")
  );
