import { it, mock } from "node:test";
import assert from "node:assert";
import { callProp, get, noop, pipe, tap } from "riocuru";
import { tos } from "@grucloud/core/tos.js";
import config404 from "./config/config.404.js";
import { command, expectFailure, force } from "./commands.js";

const fail = (message) => () => assert.fail(new Error(message));

const wasCalled = pipe(get("mock"), callProp("callCount"), Boolean);

const spies = () => ({
  name: "mock",
  onDeployed: { init: mock.fn() },
  onDestroyed: { init: mock.fn() },
});
const initFailure = () => ({
  name: "mock-init",
  onDeployed: {
    init: fail("i throw in onDeployed init"),
  },
  onDestroyed: {
    init: fail("i throw in onDestroyed init"),
  },
});
const failingActions = () => ({
  init: noop,
  actions: [
    { name: "Ping", command: () => Promise.resolve() },
    {
      name: "SSH",
      command: () => Promise.reject(new Error("i throw in a command")),
    },
  ],
});
const actionFailure = () => ({
  name: "mock-action",
  onDeployed: failingActions(),
  onDestroyed: failingActions(),
});

export const hookScenarios = ({
  createCli,
  createSuccessCli = createCli(),
  destroyedAfterFailure,
  checkDeploy,
  checkDestroy,
  runOptions,
  checkRun = noop,
}) => {
  it(
    "onDeployed",
    pipe(spies, (hook) =>
      pipe(
        hook,
        createSuccessCli,
        tap(force("planApply")),
        tap(() => {
          assert(wasCalled(hook.onDeployed.init));
        }),
        force("planDestroy"),
        () => {
          assert(wasCalled(hook.onDestroyed.init));
        }
      )
    )
  );
  it(
    "hook execution after failed apply and destroy",
    pipe(spies, (hook) =>
      pipe(
        hook,
        createCli(config404),
        tap(
          expectFailure(force("planApply"), (error) => {
            assert(error.error, tos(error));
            assert(!wasCalled(hook.onDeployed.init));
          })
        ),
        expectFailure(
          command("planDestroy")({ force: true, all: true }),
          ({ error }) => {
            assert.equal(
              error.lives.results[0].results[0].error.response.status,
              404
            );
            assert.equal(
              wasCalled(hook.onDestroyed.init),
              destroyedAfterFailure
            );
          }
        )
      )
    )
  );
  it(
    "planApply init throw",
    pipe(
      initFailure,
      createCli(),
      tap(
        expectFailure(force("planApply"), ({ error }) => {
          assert(error.error);
          checkDeploy(error);
        })
      ),
      expectFailure(force("planDestroy"), ({ error }) => {
        checkDestroy(error);
      })
    )
  );
  it(
    "run --onDeployed init throw",
    pipe(
      initFailure,
      createCli(),
      expectFailure(command("planRunScript")(runOptions), ({ error }) => {
        assert(error.error);
        checkRun(error);
      })
    )
  );
  it(
    "action throw",
    pipe(
      actionFailure,
      createCli(),
      tap(
        expectFailure(force("planApply"), ({ error }) => {
          checkDeploy(error);
        })
      ),
      expectFailure(force("planDestroy"), ({ error }) => {
        assert(error.error);
        checkDestroy(error);
      })
    )
  );
};
