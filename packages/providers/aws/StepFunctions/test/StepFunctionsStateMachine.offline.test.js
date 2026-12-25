import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, keys, map, pipe } from "riocuru";
import { StepFunctionsStateMachine } from "../StepFunctionsStateMachine.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const lives = { getById: () => undefined, getByType: () => [] };

const providerConfig = {
  region: "us-east-1",
  accountId: () => "123456789012",
};

const filterLive = pipe({}, StepFunctionsStateMachine, get("filterLive"));

const toLoggingConfiguration = (loggingConfiguration) =>
  pipe(
    { definition: { StartAt: "A" }, loggingConfiguration },
    filterLive({ lives, providerConfig }),
    get("loggingConfiguration")
  );

const destinations = [
  {
    cloudWatchLogsLogGroup: {
      logGroupArn: "arn:aws:logs:us-east-1:123456789012:log-group:my-logs:*",
    },
  },
];

const QUEUE_PATH = "123456789012/my-queue";

const { dependencyIds } = pipe(
  {},
  StepFunctionsStateMachine,
  get("dependencies.sqsQueues")
);

const LIVE = {
  definition: {
    States: {
      Send: {
        Parameters: {
          QueueUrl: `https://sqs.us-east-1.amazonaws.com/${QUEUE_PATH}`,
        },
      },
    },
  },
};

const findQueues = (host) =>
  pipe(
    LIVE,
    dependencyIds({
      lives: {
        getByType: () => () =>
          [
            {
              id: "other",
              live: { QueueUrl: `https://${host}/${QUEUE_PATH}-other` },
            },
            {
              id: "my-queue-id",
              live: { QueueUrl: `https://${host}/${QUEUE_PATH}` },
            },
          ],
      },
      config: {},
    })
  );

describe("StepFunctions state machine", () => {
  // AWS and the AWS Emulator do not return the keys in the same order
  it("writes the logging configuration in the same order", () =>
    pipe(
      [
        { level: "ERROR", includeExecutionData: true, destinations },
        { destinations, includeExecutionData: true, level: "ERROR" },
      ],
      map(pipe(toLoggingConfiguration, keys)),
      assertEqual([
        ["destinations", "includeExecutionData", "level"],
        ["destinations", "includeExecutionData", "level"],
      ])
    ));

  it("depends on its queue", () =>
    pipe(
      "sqs.us-east-1.amazonaws.com",
      findQueues,
      assertEqual(["my-queue-id"])
    ));

  it("depends on its queue on the AWS Emulator", () =>
    pipe("127.0.0.1:9297", findQueues, assertEqual(["my-queue-id"])));

  it("keeps the values", () =>
    pipe(
      { level: "ERROR", destinations },
      toLoggingConfiguration,
      get("level"),
      assertEqual("ERROR")
    ));

  it("accepts a state machine without logs", () =>
    pipe(
      { level: "OFF", includeExecutionData: false },
      toLoggingConfiguration,
      assertEqual({ level: "OFF", includeExecutionData: false })
    ));
});
