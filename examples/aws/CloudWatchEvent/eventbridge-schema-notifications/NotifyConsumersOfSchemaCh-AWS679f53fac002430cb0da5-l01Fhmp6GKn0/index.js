"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }),
  (exports.handler =
    exports.flatten =
    exports.PHYSICAL_RESOURCE_ID_REFERENCE =
      void 0);
exports.PHYSICAL_RESOURCE_ID_REFERENCE = "PHYSICAL:RESOURCEID:";
function flatten(object) {
  return Object.assign(
    {},
    ...(function _flatten(child, path = []) {
      return [].concat(
        ...Object.keys(child).map((key) => {
          const childKey = Buffer.isBuffer(child[key])
            ? child[key].toString("utf8")
            : child[key];
          return typeof childKey == "object" && childKey !== null
            ? _flatten(childKey, path.concat([key]))
            : { [path.concat([key]).join(".")]: childKey };
        })
      );
    })(object)
  );
}
exports.flatten = flatten;
function decodeSpecialValues(object, physicalResourceId) {
  return JSON.parse(JSON.stringify(object), (_k, v) => {
    switch (v) {
      case exports.PHYSICAL_RESOURCE_ID_REFERENCE:
        return physicalResourceId;
      default:
        return v;
    }
  });
}
function filterKeys(object, pred) {
  return Object.entries(object).reduce(
    (acc, [k, v]) => (pred(k) ? { ...acc, [k]: v } : acc),
    {}
  );
}
// "CloudWatchLogs" is in "@aws-sdk/client-cloudwatch-logs". Most of the names of the services have no dash
const clientNames = {
  CloudWatchLogs: "cloudwatch-logs",
  CognitoIdentityServiceProvider: "cognito-identity-provider",
};
const loadSdk = (service) =>
  require(`@aws-sdk/client-${clientNames[service] ?? service.toLowerCase()}`);
const toCommandName = (action) =>
  `${action[0].toUpperCase()}${action.slice(1)}Command`;
// The metadata of the responses is not in the result
const callService = async ({
  service,
  action,
  region,
  parameters,
  assumedRoleArn,
  sessionName,
}) => {
  const sdk = loadSdk(service);
  const Client = Object.entries(sdk).find(
    ([name]) => name.endsWith("Client") && name !== "__Client"
  )[1];
  const Command = sdk[toCommandName(action)];
  if (!Command)
    throw Error(`Action ${action} does not exist in service ${service}.`);
  let credentials;
  if (assumedRoleArn) {
    const { STSClient, AssumeRoleCommand } = require("@aws-sdk/client-sts");
    const { Credentials } = await new STSClient({}).send(
      new AssumeRoleCommand({
        RoleArn: assumedRoleArn,
        RoleSessionName: sessionName,
      })
    );
    credentials = {
      accessKeyId: Credentials.AccessKeyId,
      secretAccessKey: Credentials.SecretAccessKey,
      sessionToken: Credentials.SessionToken,
    };
  }
  const client = new Client({
    ...(region && { region }),
    ...(credentials && { credentials }),
  });
  const { $metadata, ...response } = await client.send(
    new Command(parameters ?? {})
  );
  return { region: await client.config.region(), response };
};
async function handler(event, context) {
  try {
    console.log(JSON.stringify({ ...event, ResponseURL: "..." })),
      (event.ResourceProperties.Create = decodeCall(
        event.ResourceProperties.Create
      )),
      (event.ResourceProperties.Update = decodeCall(
        event.ResourceProperties.Update
      )),
      (event.ResourceProperties.Delete = decodeCall(
        event.ResourceProperties.Delete
      ));
    let physicalResourceId;
    switch (event.RequestType) {
      case "Create":
        physicalResourceId =
          event.ResourceProperties.Create?.physicalResourceId?.id ??
          event.ResourceProperties.Update?.physicalResourceId?.id ??
          event.ResourceProperties.Delete?.physicalResourceId?.id ??
          event.LogicalResourceId;
        break;
      case "Update":
      case "Delete":
        physicalResourceId =
          event.ResourceProperties[event.RequestType]?.physicalResourceId?.id ??
          event.PhysicalResourceId;
        break;
    }
    let flatData = {},
      data = {};
    const call = event.ResourceProperties[event.RequestType];
    if (call) {
      const sessionName =
        `${new Date().getTime()}-${physicalResourceId}`.substring(0, 64);
      try {
        const { region, response } = await callService({
          ...call,
          sessionName,
          parameters:
            call.parameters &&
            decodeSpecialValues(call.parameters, physicalResourceId),
        });
        flatData = {
          apiVersion: call.apiVersion,
          region,
          ...flatten(response),
        };
        let outputPaths;
        call.outputPath
          ? (outputPaths = [call.outputPath])
          : call.outputPaths && (outputPaths = call.outputPaths),
          outputPaths
            ? (data = filterKeys(flatData, startsWithOneOf(outputPaths)))
            : (data = flatData);
      } catch (e) {
        if (
          !call.ignoreErrorCodesMatching ||
          !new RegExp(call.ignoreErrorCodesMatching).test(e.name)
        )
          throw e;
      }
      call.physicalResourceId?.responsePath &&
        (physicalResourceId = flatData[call.physicalResourceId.responsePath]);
    }
    await respond("SUCCESS", "OK", physicalResourceId, data);
  } catch (e) {
    console.log(e),
      await respond(
        "FAILED",
        e.message || "Internal Error",
        context.logStreamName,
        {}
      );
  }
  function respond(responseStatus, reason, physicalResourceId, data) {
    const responseBody = JSON.stringify({
      Status: responseStatus,
      Reason: reason,
      PhysicalResourceId: physicalResourceId,
      StackId: event.StackId,
      RequestId: event.RequestId,
      LogicalResourceId: event.LogicalResourceId,
      NoEcho: !1,
      Data: data,
    });
    console.log("Responding", responseBody);
    const parsedUrl = require("url").parse(event.ResponseURL),
      requestOptions = {
        hostname: parsedUrl.hostname,
        path: parsedUrl.path,
        method: "PUT",
        headers: { "content-type": "", "content-length": responseBody.length },
      };
    return new Promise((resolve, reject) => {
      try {
        const request = require("https").request(requestOptions, resolve);
        request.on("error", reject), request.write(responseBody), request.end();
      } catch (e) {
        reject(e);
      }
    });
  }
}
exports.handler = handler;
function decodeCall(call) {
  if (!!call) return JSON.parse(call);
}
function startsWithOneOf(searchStrings) {
  return function (string) {
    for (const searchString of searchStrings)
      if (string.startsWith(searchString)) return !0;
    return !1;
  };
}
