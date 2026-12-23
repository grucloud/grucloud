import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import assert from "node:assert";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { main } from "@grucloud/core/cli/cliMain.js";
import { map, pipe, unless } from "riocuru";

const execute = promisify(execFile);

const filename = "./test/MockStack.js";
const configFileDefault = "./test/config.js";
const configFile404 = path.join(import.meta.dirname, "./config/config.404.js");
const configFile500 = path.join(import.meta.dirname, "./config/config.500.js");
const configFile409 = path.join(import.meta.dirname, "./config/config.409.js");

const configFileGetId500 = path.join(
  import.meta.dirname,
  "./config/config.getId.500.js"
);

const configFileNetworkError = path.join(
  import.meta.dirname,
  "./config/config.networkError.js"
);

const configFile400Retry = path.join(
  import.meta.dirname,
  "./config/config.400.retry.js"
);
const configFile400RetryOnce = path.join(
  import.meta.dirname,
  "./config/config.400.retry.once.js"
);

const configFileTimeout = path.join(
  import.meta.dirname,
  "./config/config.timeout.js"
);

const configFileTimeoutOnce = path.join(
  import.meta.dirname,
  "./config/config.timeout.once.js"
);
const commandsReadOnly = ["plan", "list"];
const commandsWrite = ["destroy -f -a"];

const commandsHooks = ["run --onDeployed", "run --onDestroyed"];
const commandsAll = [
  "apply -f",
  ...commandsWrite,
  ...commandsReadOnly,
  ...commandsHooks,
];

const onExitOk = ({ code }) => assert.equal(code, 0);

const runProgram = pipe(
  ({ cmds = [], configFile = configFileDefault, onExit = onExitOk }) => ({
    argv: ["node", "gc", "--infra", filename, "--config", configFile, ...cmds],
    onExit,
  }),
  main
);
const runLocal = unless(
  () => Boolean(process.env.CONTINUOUS_INTEGRATION),
  runProgram
);

describe("cli", function () {
  it("info", () => runProgram({ cmds: ["info"] }));
  it("info mock", () => runProgram({ cmds: ["info", "--provider", "mock"] }));
  it("graph target ", () => runLocal({ cmds: ["graph", "--noOpen"] }));
  it("resources type mind map", () => runLocal({ cmds: ["tree", "--noOpen"] }));
  it("resources name mind map", () =>
    runLocal({ cmds: ["tree", "--full", "--noOpen"] }));
  it("query plan", () => runProgram({ cmds: ["plan"] }));
  it("output", () =>
    runProgram({
      cmds: [
        "output",
        "--group",
        "Compute",
        "--type",
        "Ip",
        "--name",
        "myip",
        "--field",
        "id",
      ],
    }));
  it("output name not found", () =>
    runProgram({
      cmds: [
        "output",
        "--group",
        "Compute",
        "--type",
        "Ip",
        "--name",
        "idonotexist",
        "--field",
        "id",
      ],
      onExit: ({ code }) => assert.equal(code, 1),
    }));
  it("cli apply plan", () => runProgram({ cmds: ["apply", "--force"] }));
  it("destroy plan", () => runProgram({ cmds: ["destroy", "--force"] }));
  it("list all", () => runProgram({ cmds: ["list", "--all"] }));
  it("list our", () => runProgram({ cmds: ["list", "--our"] }));
  it("list by type", () =>
    runProgram({ cmds: ["list", "--types", "Server", "Ip"] }));
  it("list by provider", () =>
    runProgram({ cmds: ["list", "--provider", "Moc"] }));
  it(
    "destroy by type",
    pipe(
      () => ({ cmds: ["d", "--types", "Serv", "-f"] }),
      runProgram,
      (result) => {
        assert.equal(result, 0);
      }
    )
  );
  it("--config notexisting.js", () =>
    main({
      argv: ["node", "gc", "--config", "notexisting.js", "list"],
      onExit: ({ code }) => assert.equal(code, 1),
    }));
  it("--infra infraNoCreateStack.js", () =>
    main({
      argv: [
        "node",
        "gc",
        "--infra",
        path.join(import.meta.dirname, "infra", "infraNoCreateStack.js"),
        "--config",
        configFileDefault,
        "list",
      ],
      onExit: ({ code, error: { message } }) => {
        assert.equal(code, 1);
        assert.equal(message, "no createStack provided");
      },
    }));
  it.skip("--infra infraNoInfra.js", () =>
    main({
      argv: [
        "node",
        "gc",
        "--infra",
        path.join(import.meta.dirname, "infra", "infraNoInfra.js"),
        "--config",
        configFileDefault,
        "list",
      ],
      onExit: ({ code, error: { message } }) => {
        assert.equal(code, -1);
        assert.equal(message, "no infra provided in createStack");
      },
    }));
  it("--infra infraNoProvider.js", () =>
    main({
      argv: [
        "node",
        "gc",
        "--infra",
        path.join(import.meta.dirname, "infra", "infraNoProvider.js"),
        "--config",
        configFileDefault,
        "list",
      ],
      onExit: ({ code, error }) => {
        assert.equal(code, 1);
        assert.equal(error.error.message, "no provider provided");
      },
    }));
  it("version", function () {
    const program = fileURLToPath(
      import.meta.resolve("@grucloud/core/cli/cliEntry.js")
    );
    return pipe(
      () =>
        execute(process.execPath, [program, "--version"], {
          cwd: import.meta.dirname,
        }),
      ({ stdout }) => assert.match(stdout.trim(), /^\d+\.\d+\.\d+/)
    )();
  });
  it("save to json", () =>
    runProgram({ cmds: ["plan", "--json", "gc.result.json"] }));
});

describe("cli error", function () {
  it(
    "cli invalid provider",
    pipe(
      () => commandsAll,
      map.series((command) =>
        runProgram({
          cmds: `${command} --provider idonotexist`.split(" "),
          onExit: ({ code, error }) => {
            assert.equal(
              code,
              1,
              `invalid code error code for command ${command}`
            );
            assert(error.error.message, `no message in command: ${command}`);
          },
        })
      ),
      (results) => {
        assert.deepEqual(results, [1, 1, 1, 1, 1, 1]);
      }
    )
  );
  //TODO
  it(
    "cli 500",
    pipe(
      () => commandsWrite,
      map.series((command) =>
        runProgram({
          cmds: command.split(" "),
          configFile: configFile500,
          onExit: ({ code, error }) => {
            assert.equal(code, 1, `error i command ${command}`);

            assert(error.error.resultDestroy);
            error.error.resultDestroy.results[0].resultDestroy.results.forEach(
              assert
            );
          },
        })
      ),
      (results) => {
        assert.deepEqual(results, [1]);
      }
    )
  );

  it("cli timeout once", () =>
    pipe(
      commandsAll,
      map.series((command) =>
        runProgram({
          cmds: command.split(" "),
          configFile: configFileTimeoutOnce,
          onExit: ({ code, error }) => {
            assert.equal(code, 0, `error for command: ${command}`);
            assert(!error);
          },
        })
      )
    ));
  it(
    "cli Apply get Id 500",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFileGetId500,
        onExit: ({ code, error: { error } }) => {
          assert.equal(code, 1);
          assert(error.error);

          assert(error.resultDeploy.resultCreate);
          assert(error.resultDeploy.resultCreate.error);
          //TODO Sometimes it fails.
          //assert.equal(resultCreate.results[0].error.Status, 500);
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );
  it(
    "cli plan 404",
    pipe(
      () => ({
        cmds: "plan",
        configFile: configFile404,
        onExit: ({ code, error }) => {
          assert.equal(code, 1);
          assert(error.error.lives.error);
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );
  it(
    "cli Query Network error",
    pipe(
      () => ({
        cmds: "plan",
        configFile: configFileNetworkError,
        onExit: ({ code, error: { error } }) => {
          assert.equal(code, 1);
          assert(error.lives.error, `error.lives.error`);

          assert.equal(
            error.lives.results[0].results[0].error.message,
            "Network Error"
          );
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );
  it(
    "cli Query timeout",
    pipe(
      () => ({
        cmds: "plan",
        configFile: configFileTimeout,
        onExit: ({ code, error: { error } }) => {
          assert.equal(code, 1);
          assert(error.lives.error);
          assert.equal(
            error.lives.results[0].results[0].error.code,
            "ECONNABORTED"
          );
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );

  it(
    "cli Apply 404",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFile404,
        onExit: ({ code, error }) => {
          assert.equal(code, 1);
          assert(error.error.lives.error);
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );
  it(
    "cli Apply Network error",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFileNetworkError,
        onExit: ({ code, error: { error } }) => {
          assert.equal(code, 1);

          assert(error.lives.error);
          assert.equal(
            error.lives.results[0].results[0].error.message,
            "Network Error"
          );
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );
  it(
    "cli Apply timeout",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFileTimeout,
        onExit: ({ code, error: { error } }) => {
          assert.equal(code, 1);

          assert(error.lives.error);
          assert.equal(
            error.lives.results[0].results[0].error.code,
            "ECONNABORTED"
          );
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );

  it(
    "cli Apply 409",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFile409,
        onExit: ({ code, error: { error } }) => {
          assert(error.error);
        },
      }),
      runProgram,
      (result) => {
        assert.deepEqual(result, 1);
      }
    )
  );

  it(
    "cli 404",
    pipe(
      () => commandsReadOnly,
      map.series((command) =>
        runProgram({
          cmds: command.split(" "),
          configFile: configFile404,
          onExit: ({ code, error }) => {
            assert.equal(code, 1, `should be an error for command ${command}`);
            assert(error);
          },
        })
      ),
      (results) => {
        assert.deepEqual(results, [1, 1]);
      }
    )
  );

  it(
    "cli network error",
    pipe(
      () => [...commandsReadOnly, ...commandsWrite],
      map.series((command) =>
        runProgram({
          cmds: command.split(" "),
          configFile: configFileNetworkError,
          onExit: ({ code, error }) => {
            assert.equal(code, 1, `command ${command}`);
            assert(error.error, `command ${command}`);
          },
        })
      ),
      (results) => {
        assert.deepEqual(results, [1, 1, 1]);
      }
    )
  );

  it(
    "cli 400 retry",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFile400Retry,
        onExit: ({ code }) => {
          assert.equal(code, 1);
        },
      }),
      runProgram,
      (result) => {
        assert.equal(result, 1);
      }
    )
  );

  it(
    "cli timeout ",
    pipe(
      () => commandsReadOnly,
      map.series((command) =>
        runProgram({
          cmds: command.split(" "),
          configFile: configFileTimeout,
          onExit: ({ code, error }) => {
            assert.equal(code, 1);
            assert(error.error);

            /*assert.equal(
            error.results[0].result.results[0].error.Code,
            "ECONNABORTED"
          );*/
          },
        })
      ),
      (results) => {
        assert.deepEqual(results, [1, 1]);
      }
    )
  );
  it.skip(
    "cli 400 retry once",
    pipe(
      () => ({
        cmds: ["apply", "-f"],
        configFile: configFile400RetryOnce,
        onExit: ({ code, error }) => {
          assert(!error);
          assert.equal(code, 0);
        },
      }),
      runProgram,
      (result) => {
        assert.equal(result, 0);
      }
    )
  );
  it(
    "cli run invalid command",
    pipe(
      () => ({
        cmds: ["run", ""],
        onExit: ({ code }) => {
          assert.equal(code, 1);
        },
      }),
      runProgram,
      (result) => {
        assert.equal(result, 1);
      }
    )
  );
});
