import { describe, it } from "node:test";
import assert from "node:assert";
import { access } from "node:fs/promises";
import { join } from "node:path";
import { createResources } from "./MockStack.js";
import { injectAnswers } from "@grucloud/prompts";

import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { callProp, get, identity, pipe, pluck, tap } from "riocuru";
import { command, force, expectFailure, checkSuccess } from "./commands.js";

const createCli =
  (prepare = identity) =>
  () =>
    Cli({
      createStack: ({ createProvider }) => ({
        provider: prepare(
          createProvider(MockProvider, { config: () => ({}), createResources })
        ),
      }),
    });
const svgFile = "artifacts/diagram-start-error.svg";
const graphOptions = {
  commandOptions: { svgFile },
  programOptions: { workingDirectory: import.meta.dirname },
};
const failure = () => Promise.reject(new Error("stub-error"));
const checkInit = ({ code, error }) => {
  assert.equal(code, 422);
  assert(error.error);
  assert.equal(error.results.length, 1);
  assert.equal(error.results[0].error.message, "stub-error");
  assert(error.results[0].provider);
};
const startFailure = (name) =>
  expectFailure(command(name)(), ({ code, error }) => {
    assert.equal(code, 422);
    assert(error.start.error);
  });
const answer = (value) =>
  tap(() => {
    injectAnswers([value]);
  });
const apply = callProp("planApply", {});

describe("MockProviderCli", function () {
  it(
    "init and uninit error",
    pipe(
      createCli(
        tap((provider) => {
          provider.init = failure;
          provider.unInit = failure;
        })
      ),
      tap(expectFailure(command("init")(), checkInit)),
      expectFailure(command("unInit")(), checkInit)
    )
  );
  it(
    "start error",
    pipe(
      createCli(
        tap((provider) => {
          provider.start = failure;
        })
      ),
      tap(startFailure("list")),
      tap(startFailure("planQuery")),
      tap(startFailure("planApply")),
      startFailure("planDestroy")
    )
  );
  ["graphTarget", "graphTree"].forEach((name) => {
    it(
      `${name} stops on a start error and writes no file`,
      pipe(
        createCli(
          tap((provider) => {
            provider.start = failure;
          })
        ),
        tap(
          expectFailure(callProp(name, graphOptions), ({ code, error }) => {
            assert.equal(code, 422);
            assert.equal(error.results[0].error.message, "stub-error");
          })
        ),
        () => assert.rejects(access(join(import.meta.dirname, svgFile)))
      )
    );
  });
  it(
    "delete with multiple ids",
    pipe(createCli(), (cli) =>
      pipe(
        cli,
        command("list")(),
        get("lives.results.0.results.0.resources"),
        tap(assert),
        pluck("id"),
        (id) => ({ commandOptions: { force: true, id } }),
        cli.planDestroy,
        assert
      )
    )
  );
  it("apply", pipe(createCli(), force("planApply"), assert));
  it(
    "abort deploy and destroy",
    pipe(
      createCli(),
      tap(pipe(command("info")(), tap(checkSuccess), get("results"), assert)),
      tap(pipe(command("init")(), checkSuccess)),
      tap(pipe(command("unInit")(), checkSuccess)),
      tap(
        pipe(
          command("planDestroy")({ force: true, name: "volume" }),
          tap(checkSuccess),
          (result) => {
            assert.equal(
              result.resultQueryDestroy.results[0].plans[0].resource.name,
              "volume"
            );
          }
        )
      ),
      tap(force("planDestroy")),
      answer(false),
      tap(apply),
      answer(true),
      tap(pipe(apply, assert)),
      answer(false),
      tap(command("planDestroy")()),
      answer(true),
      tap(pipe(command("planDestroy")(), assert)),
      command("list")({ our: true }),
      assert
    )
  );
});
