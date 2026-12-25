const base = require("../resources");

// Changes the schema of the API: a new path, a method which is removed, and one which changes.
// The next step of the test puts them back.
const updateSchema = ({ paths, ...schema }) => {
  const { options, ...petsMethods } = paths["/pets"];
  const root = paths["/"].get;
  return {
    ...schema,
    paths: {
      ...paths,
      "/": { get: { ...root, operationId: "GetRoot" } },
      "/health": {
        get: {
          responses: { 200: { description: "200 response" } },
          "x-amazon-apigateway-integration": {
            type: "MOCK",
            passthroughBehavior: "WHEN_NO_MATCH",
            requestTemplates: { "application/json": '{"statusCode": 200}' },
            responses: { default: { statusCode: "200" } },
          },
        },
      },
      "/pets": petsMethods,
    },
  };
};

exports.createResources = (input) =>
  base
    .createResources(input)
    .filter(({ type }) => type === "RestApi")
    .map(({ properties, ...resource }) => ({
      ...resource,
      properties: (context) => {
        const { schema, ...others } = properties(context);
        return { ...others, schema: updateSchema(schema) };
      },
    }));
