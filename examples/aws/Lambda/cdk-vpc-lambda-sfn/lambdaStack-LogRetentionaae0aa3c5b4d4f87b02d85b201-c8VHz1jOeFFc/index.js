"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }),
  (exports.handler = void 0);
const {
  CloudWatchLogsClient,
  CreateLogGroupCommand,
  DeleteRetentionPolicyCommand,
  PutRetentionPolicyCommand,
} = require("@aws-sdk/client-cloudwatch-logs");
const createClient = (region, options) =>
  new CloudWatchLogsClient({
    region,
    ...(options.maxRetries !== undefined && {
      maxAttempts: options.maxRetries + 1,
    }),
  });
async function createLogGroupSafe(logGroupName, region, options) {
  var _a;
  let retryCount =
    (options == null ? void 0 : options.maxRetries) == null
      ? 10
      : options.maxRetries;
  const delay =
    ((_a = options == null ? void 0 : options.retryOptions) === null ||
    _a === void 0
      ? void 0
      : _a.base) == null
      ? 10
      : options.retryOptions.base;
  do
    try {
      await createClient(region, options).send(
        new CreateLogGroupCommand({ logGroupName })
      );
      return;
    } catch (error) {
      if (error.name === "ResourceAlreadyExistsException") return;
      if (error.name === "OperationAbortedException")
        if (retryCount > 0) {
          retryCount--,
            await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        } else throw new Error("Out of attempts to create a logGroup");
      throw error;
    }
  while (!0);
}
async function setRetentionPolicy(
  logGroupName,
  region,
  options,
  retentionInDays
) {
  var _a;
  let retryCount =
    (options == null ? void 0 : options.maxRetries) == null
      ? 10
      : options.maxRetries;
  const delay =
    ((_a = options == null ? void 0 : options.retryOptions) === null ||
    _a === void 0
      ? void 0
      : _a.base) == null
      ? 10
      : options.retryOptions.base;
  do
    try {
      const cloudwatchlogs = createClient(region, options);
      retentionInDays
        ? await cloudwatchlogs.send(
            new PutRetentionPolicyCommand({ logGroupName, retentionInDays })
          )
        : await cloudwatchlogs.send(
            new DeleteRetentionPolicyCommand({ logGroupName })
          );
      return;
    } catch (error) {
      if (error.name === "OperationAbortedException")
        if (retryCount > 0) {
          retryCount--,
            await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        } else throw new Error("Out of attempts to create a logGroup");
      throw error;
    }
  while (!0);
}
async function handler(event, context) {
  try {
    console.log(JSON.stringify(event));
    const logGroupName = event.ResourceProperties.LogGroupName,
      logGroupRegion = event.ResourceProperties.LogGroupRegion,
      retryOptions = parseRetryOptions(event.ResourceProperties.SdkRetry);
    if (
      (event.RequestType === "Create" || event.RequestType === "Update") &&
      (await createLogGroupSafe(logGroupName, logGroupRegion, retryOptions),
      await setRetentionPolicy(
        logGroupName,
        logGroupRegion,
        retryOptions,
        parseInt(event.ResourceProperties.RetentionInDays, 10)
      ),
      event.RequestType === "Create")
    ) {
      const region = process.env.AWS_REGION;
      await createLogGroupSafe(
        `/aws/lambda/${context.functionName}`,
        region,
        retryOptions
      ),
        await setRetentionPolicy(
          `/aws/lambda/${context.functionName}`,
          region,
          retryOptions,
          1
        );
    }
    await respond("SUCCESS", "OK", logGroupName);
  } catch (e) {
    console.log(e),
      await respond("FAILED", e.message, event.ResourceProperties.LogGroupName);
  }
  function respond(responseStatus, reason, physicalResourceId) {
    const responseBody = JSON.stringify({
      Status: responseStatus,
      Reason: reason,
      PhysicalResourceId: physicalResourceId,
      StackId: event.StackId,
      RequestId: event.RequestId,
      LogicalResourceId: event.LogicalResourceId,
      Data: { LogGroupName: event.ResourceProperties.LogGroupName },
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
  function parseRetryOptions(rawOptions) {
    const retryOptions = {};
    return (
      rawOptions &&
        (rawOptions.maxRetries &&
          (retryOptions.maxRetries = parseInt(rawOptions.maxRetries, 10)),
        rawOptions.base &&
          (retryOptions.retryOptions = {
            base: parseInt(rawOptions.base, 10),
          })),
      retryOptions
    );
  }
}
exports.handler = handler;
