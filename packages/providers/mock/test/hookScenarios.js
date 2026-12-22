import { it } from "node:test";
import assert from "node:assert";
import sinon from "sinon";
import { noop, pipe, tap } from "riocuru";
import { tos } from "@grucloud/core/tos.js";
import config404 from "./config/config.404.js";
import { command, expectFailure, force } from "./commands.js";

const spies = () => ({
  name: "mock",
  onDeployed: { init: sinon.spy() },
  onDestroyed: { init: sinon.spy() },
});
const initFailure = () => ({
  name: "mock-init",
  onDeployed: {
    init: sinon.stub().throws(new Error("i throw in onDeployed init")),
  },
  onDestroyed: {
    init: sinon.stub().throws(new Error("i throw in onDestroyed init")),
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
          assert(hook.onDeployed.init.called);
        }),
        force("planDestroy"),
        () => {
          assert(hook.onDestroyed.init.called);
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
            assert(!hook.onDeployed.init.called);
          })
        ),
        expectFailure(
          command("planDestroy")({ force: true, all: true }),
          ({ error }) => {
            assert.equal(
              error.lives.results[0].results[0].error.response.status,
              404
            );
            assert.equal(hook.onDestroyed.init.called, destroyedAfterFailure);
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
