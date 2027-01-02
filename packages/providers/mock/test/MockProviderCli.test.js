import { describe, it } from "node:test";
import assert from "node:assert";
import { access } from "node:fs/promises";
import { join } from "node:path";
import { createResources } from "./MockStack.js";
import { injectAnswers } from "@grucloud/prompts";

import { MockProvider } from "../MockProvider.js";
import { Cli } from "@grucloud/core/cli/cliCommands.js";
import { callProp, get, identity, pipe, pluck, tap, unless } from "riocuru";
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

const countListings = (t) =>
  tap((provider) => {
    t.listLives = t.mock.method(provider, "spinnersStartListLives").mock;
  });
const testDestroy = ({ t, options, expected }) =>
  pipe(
    tap(() => {
      t.listLives.resetCalls();
    }),
    command("planDestroy")({ force: true, ...options }),
    ({ lives }) => {
      assert(lives.results);
      assert.equal(t.listLives.callCount(), expected);
    }
  );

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
    "price does not start the provider",
    pipe(
      createCli(
        tap((provider) => {
          provider.start = unless(get("offline"), failure);
          provider.getTargetResources = () => [
            {
              toJSON: () => ({ groupType: "Compute::Server", displayName: "a" }),
              getCost: () => [{ name: "server", monthly: 2 }],
            },
            { isDefault: true },
          ];
        })
      ),
      command("price")(),
      get("results.0"),
      ({ resources, total }) => {
        assert.deepEqual(pipe(resources, pluck("cost")), [
          [{ name: "server", monthly: 2 }],
        ]);
        assert.equal(total, 2);
      }
    )
  );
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
  it("destroy lists what is left, unless nothing was destroyed", (t) =>
    pipe(
      createCli(countListings(t)),
      tap(force("planApply")),
      tap(testDestroy({ t, options: { name: "not-found" }, expected: 0 })),
      answer(false),
      tap(testDestroy({ t, options: { force: false }, expected: 0 })),
      tap(testDestroy({ t, options: { name: "volume" }, expected: 1 })),
      force("planDestroy")
    )());
});
