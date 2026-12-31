import assert from "node:assert/strict";
import { fromNodeProviderChain } from "@grucloud/credential-providers";
import { createAwsFetch } from "./requestHandler.js";
import { createRequire } from "node:module";
import {
  applyTo,
  assign,
  eq,
  isFunction,
  noop,
  replace,
  startsWith,
  tap,
  toUpperCase,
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

const toPackage = prepend("@grucloud/aws-client-");

// "sns" => true when @grucloud/aws-client-sns is installed: it replaces @aws-sdk/client-sns.
export const hasOwnClient = tryCatch(
  pipe(toPackage, require.resolve, Boolean),
  () => false
);

// "sns" => the native package, falling back to the AWS SDK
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

const operationName = replace(/^./, toUpperCase);
const factoryName = replace(/-(\w)/g, (...[, letter]) => letter.toUpperCase());

const nativeMethod = ({ service, operations, prepare }) =>
  pipe(operationName, (action) =>
    pipe(
      operations,
      get([action]),
      tap((operation) =>
        assert.equal(
          operation?.action,
          action,
          `Unknown ${service} operation ${action}`
        )
      ),
      (operation) =>
        ([input = {}, { abortSignal, ...handlerOptions } = {}]) =>
          prepare(operation, input, { abortSignal, handlerOptions })
    )
  );

const nativeClient =
  (service) =>
  (operations) =>
  ({ requestHandler, ...options }) =>
    pipe(
      options,
      assign({
        credentials: get("credentials", () => fromNodeProviderChain()),
        fetch: () => createAwsFetch(requestHandler),
      }),
      (config) => operations[factoryName(service)](config),
      (send) =>
        switchCase(
          eq("destroy"),
          () => () => noop,
          nativeMethod({
            service,
            operations,
            // Older native clients only expose the direct send function.
            prepare:
              send.prepare ??
              ((...args) =>
                () =>
                  send(...args)),
          })
        )
    );

// Keep the receiver for methods of an AWS SDK aggregate client.
export const sdkClient = (Client) =>
  pipe(
    (config) => new Client(config),
    (endpoint) => (method) =>
      pipe(
        endpoint,
        get([method]),
        tap((fn) => assert(isFunction(fn), `${method} is not a function`)),
        (fn) => (args) => () => fn.apply(endpoint, args)
      )
  );

export const loadClient = ({ packageName, entryPoint }) =>
  pipe(
    packageName,
    findClientPackage,
    switchCase(
      startsWith("@grucloud/"),
      pipe(require, nativeClient(packageName)),
      pipe(
        require,
        get(entryPoint),
        tap((Client) =>
          assert(Client, `no endpoint ${packageName}:${entryPoint}`)
        ),
        sdkClient
      )
    )
  );
