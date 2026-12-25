import {
  and,
  filterOut,
  get,
  isDeepEqual,
  not,
  omit,
  pipe,
  set,
  when,
} from "riocuru";

// API Gateway adds these models to each new API. AWS removes them when the schema is uploaded
// without them, the AWS Emulator does not.
const DEFAULT_MODELS = {
  Empty: { title: "Empty Schema", type: "object" },
  Error: {
    title: "Error Schema",
    type: "object",
    properties: { message: { type: "string" } },
  },
};

// AWS removes "$schema" from the models of an uploaded schema
const isDefaultModel = ([name, model]) =>
  pipe(model, omit(["$schema"]), isDeepEqual(DEFAULT_MODELS[name]));

const isUsedIn =
  (schema) =>
  ([name]) =>
    JSON.stringify(schema).includes(`"#/components/schemas/${name}"`);

// { openapi, paths, components } => the same, without the default models which nothing refers to
export const omitUnusedDefaultModels = when(
  get("components.schemas"),
  (schema) =>
    pipe(
      schema,
      set(
        "components.schemas",
        pipe(
          get("components.schemas"),
          Object.entries,
          filterOut(and(isDefaultModel, not(isUsedIn(schema)))),
          Object.fromEntries
        )
      )
    )
);
