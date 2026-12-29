import assert from "node:assert";
import { describe, it } from "node:test";
import {
  assign,
  get,
  identity,
  map,
  pipe,
  pluck,
  tap,
  tryCatch,
  reject,
  slice,
} from "riocuru";
import { testEnd2End } from "../../qa.js";

const toPlan = (resultCreate) => ({
  resultQuery: { results: [{ resultCreate, resultDestroy: [] }] },
});

const emptyPlan = toPlan([]);
const notEmptyPlan = toPlan([{ id: "service" }]);

const commands = [
  "info",
  "graphTree",
  "graphTarget",
  "planDestroy",
  "planApply",
  "list",
  "planQuery",
  "genCode",
];

const createStack = () => ({});

// Records the commands, 'results' has what they return.
const makeCli = ({ calls, results }) =>
  pipe(
    () => commands,
    map((command) => [
      command,
      pipe(
        tap((params) => {
          calls.push({ command, params });
        }),
        () => results[command]?.()
      ),
    ]),
    Object.fromEntries
  );

const run = ({ results = {}, ...options }) =>
  pipe(
    () => ({ calls: [] }),
    assign({
      error: ({ calls }) =>
        tryCatch(
          pipe(
            () => ({
              title: "test",
              doGraph: false,
              steps: [{ createStack, configs: [] }],
              createCli: makeCli({
                calls,
                results: { planQuery: () => emptyPlan, ...results },
              }),
              ...options,
            }),
            testEnd2End,
            () => undefined
          ),
          identity
        )(),
    }),
    assign({ names: pipe(get("calls"), pluck("command")) })
  )();

const generated = (doSave) => () => [{ resources: { doSave }, env: [] }];

const failWith = (message) => pipe(() => Error(message), reject);

const deployed = ["info", "planDestroy", "planApply", "list", "planQuery"];

const inOrder = [...deployed, "planDestroy", "genCode"];

const assertDeepEqual = (expected) => (actual) =>
  assert.deepStrictEqual(actual, expected);

const assertPath = ({ path, expected }) =>
  tap(pipe(get(path), assertDeepEqual(expected)));

const assertSucceeds = assertPath({ path: "error", expected: undefined });

const assertFails = (pattern) =>
  tap(({ error }) => {
    assert.match(error.message, pattern);
  });

const assertDestroyedThenGenerated = tap(
  pipe(
    get("names"),
    slice(-2),
    assertDeepEqual(["planDestroy", "genCode"])
  )
);

describe("testEnd2End", { concurrency: true }, () => {
  it(
    "generates the code last, from the inventory written after the deployment",
    pipe(
      () => ({ commandOptions: { download: true } }),
      run,
      assertSucceeds,
      assertPath({ path: "names", expected: inOrder }),
      assertPath({
        path: "calls[3].params.commandOptions",
        expected: {
          all: true,
          inventory: "artifacts/inventory.json",
          download: true,
        },
      }),
      assertPath({
        path: "calls[6].params.commandOptions",
        expected: {
          inventory: "artifacts/inventory.json",
          outputDir: "",
          outputEnv: "default.template.env",
          prompt: false,
          download: true,
          inventoryFetch: false,
          skipAssets: true,
        },
      })
    )
  );
  it(
    "draws the tree and the target before deploying, without opening them",
    pipe(
      () => ({ doGraph: true, graphOptions: { full: true } }),
      run,
      assertSucceeds,
      assertPath({
        path: "names",
        expected: ["info", "graphTree", "graphTarget", ...inOrder.slice(1)],
      }),
      assertPath({
        path: "calls[1].params",
        expected: {
          commandOptions: { title: "test" },
          programOptions: { noOpen: true },
        },
      }),
      assertPath({
        path: "calls[2].params",
        expected: {
          commandOptions: { title: "test", full: true },
          programOptions: { noOpen: true },
        },
      })
    )
  );
  it(
    "succeeds when the plan is not empty and new code is generated",
    pipe(
      () => ({
        results: { planQuery: () => notEmptyPlan, genCode: generated(true) },
      }),
      run,
      assertSucceeds,
      assertDestroyedThenGenerated
    )
  );
  it(
    "fails once destroyed when the plan is not empty and the code is the same",
    pipe(
      () => ({
        results: { planQuery: () => notEmptyPlan, genCode: generated(false) },
      }),
      run,
      assertFails(/plan is not empty.*step\(s\): 1\./),
      assertDestroyedThenGenerated
    )
  );
  it(
    "runs the next steps before the destroy",
    pipe(
      () => ({ steps: [{ createStack }, { createStack }] }),
      run,
      assertSucceeds,
      assertPath({
        path: "names",
        expected: [
          ...deployed,
          "info",
          "planApply",
          "list",
          "planQuery",
          "planQuery",
          "planDestroy",
          "genCode",
        ],
      })
    )
  );
  it(
    "fails when the plan cannot be computed",
    pipe(
      () => ({ results: { planQuery: failWith("no plan") } }),
      run,
      assertFails(/no plan/)
    )
  );
  it(
    "a failure of gencode comes after the destroy",
    pipe(
      () => ({ results: { genCode: failWith("no code") } }),
      run,
      assertFails(/no code/),
      assertPath({ path: "names", expected: inOrder })
    )
  );
});

const assertMatch = (pattern) => (value) => assert.match(value, pattern);

const restoreEnv = (previous) =>
  pipe(
    tap(() => {
      delete process.env.AWS_ENDPOINT_URL;
    }),
    () => previous,
    tap.if(Boolean, (value) => {
      process.env.AWS_ENDPOINT_URL = value;
    })
  );

describe("testEnd2End on emulator", () => {
  it("writes gencode to a temp directory when AWS_ENDPOINT_URL is set", () =>
    pipe(
      () => process.env.AWS_ENDPOINT_URL,
      (previous) =>
        tryCatch(
          pipe(
            tap(() => {
              process.env.AWS_ENDPOINT_URL = "https://127.0.0.1:9297";
            }),
            () => ({ title: "my-example" }),
            run,
            assertSucceeds,
            tap(
              pipe(
                get("calls[6].params.commandOptions.outputDir"),
                assertMatch(/grucloud-emulator\/my-example$/)
              )
            )
          ),
          undefined,
          restoreEnv(previous)
        )()
    ));
});
