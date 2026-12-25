var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __markAsModule = (target) =>
  __defProp(target, "__esModule", { value: true });
var __reExport = (target, module2, desc) => {
  if (
    (module2 && typeof module2 === "object") ||
    typeof module2 === "function"
  ) {
    for (let key of __getOwnPropNames(module2))
      if (!__hasOwnProp.call(target, key) && key !== "default")
        __defProp(target, key, {
          get: () => module2[key],
          enumerable:
            !(desc = __getOwnPropDesc(module2, key)) || desc.enumerable,
        });
  }
  return target;
};
var __toModule = (module2) => {
  return __reExport(
    __markAsModule(
      __defProp(
        module2 != null ? __create(__getProtoOf(module2)) : {},
        "default",
        module2 && module2.__esModule && "default" in module2
          ? { get: () => module2.default, enumerable: true }
          : { value: module2, enumerable: true }
      )
    ),
    module2
  );
};

// codegen/graphql/mutations.ts
var createTodo = `
  mutation CreateTodo($id: ID, $name: String!, $description: String) {
    createTodo(id: $id, name: $name, description: $description) {
      id
      name
      description
      createdAt
      updatedAt
    }
  }
`;

// appsyncRequest.ts
var https = __toModule(require("https"));
var import_url = __toModule(require("url"));
var import_crypto = __toModule(require("crypto"));
var region = process.env.AWS_REGION;
var sha256 = (text) =>
  import_crypto.createHash("sha256").update(text).digest("hex");
var hmac = (key, text) =>
  import_crypto.createHmac("sha256", key).update(text).digest();
// AWS Signature Version 4, with the credentials of the function
var sign = ({ method, path, headers, body }) => {
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, "");
  const date = amzDate.slice(0, 8);
  const scope = `${date}/${region}/appsync/aws4_request`;
  const allHeaders = {
    ...headers,
    "x-amz-date": amzDate,
    ...(process.env.AWS_SESSION_TOKEN && {
      "x-amz-security-token": process.env.AWS_SESSION_TOKEN,
    }),
  };
  const names = Object.keys(allHeaders).sort();
  const signedHeaders = names.join(";");
  const canonicalRequest = [
    method,
    path,
    "",
    ...names.map((name) => `${name}:${allHeaders[name]}`),
    "",
    signedHeaders,
    sha256(body),
  ].join("\n");
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    sha256(canonicalRequest),
  ].join("\n");
  const key = [date, region, "appsync", "aws4_request"].reduce(
    hmac,
    `AWS4${process.env.AWS_SECRET_ACCESS_KEY}`
  );
  const signature = hmac(key, stringToSign).toString("hex");
  return {
    ...allHeaders,
    authorization: `AWS4-HMAC-SHA256 Credential=${process.env.AWS_ACCESS_KEY_ID}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
};
var request2 = (queryDetails, appsyncUrl, apiKey) => {
  const endpoint = new import_url.URL(appsyncUrl).hostname;
  const req = {
    method: "POST",
    path: "/graphql",
    headers: { host: endpoint, "content-type": "application/json" },
    body: JSON.stringify(queryDetails),
  };
  req.headers = apiKey ? { ...req.headers, "x-api-key": apiKey } : sign(req);
  return new Promise((resolve, reject) => {
    const httpRequest = https.request({ ...req, host: endpoint }, (result) => {
      result.on("data", (data) => {
        resolve(JSON.parse(data.toString()));
      });
    });
    httpRequest.write(req.body);
    httpRequest.end();
  });
};
var appsyncRequest_default = request2;

// main.trigger.ts
var appsyncURL = process.env.GRAPHQL_URL;
exports.handler = async (event) => {
  const variables = {
    name: event.name || "a new todo",
    description: event.description || "with a description",
  };
  const result = await appsyncRequest_default(
    { query: createTodo, variables },
    appsyncURL
  );
  if (result.errors) {
    return console.log("Errors in mutation", result.errors);
  }
  console.log(result.data);
};
