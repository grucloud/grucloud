import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, open } from "node:fs/promises";
import path from "node:path";
import { platform } from "node:process";
import {
  all,
  and,
  append,
  assign,
  eq,
  forEach,
  get,
  identity,
  map,
  not,
  isNil,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  join,
} from "riocuru";

const isPosix = not(eq(platform, "win32"))();

// Ctrl+C is only sent to the runner: each command has its own group of processes.
const toGroup = when(
  () => isPosix,
  (pid) => -pid
);

const killWith = (signal) => (pid) => process.kill(pid, signal);

const signalGroup = ({ child, signal }) =>
  pipe(child, get("pid"), toGroup, killWith(signal));

// The processes may be over already.
const killGroup = tryCatch(signalGroup, () => undefined);

const isRunning = and(eq(get("exitCode"), null), eq(get("signalCode"), null));

const forceKill = pipe(
  all({ child: identity, signal: () => "SIGKILL" }),
  killGroup
);

const killIfRunning = when(isRunning, forceKill);

// The time to stop properly, before being killed
const GRACE_PERIOD = 5e3;

// The child keeps the runner alive, not the timer.
const terminate = (child) => {
  killGroup({ child, signal: "SIGTERM" });
  setTimeout(() => killIfRunning(child), GRACE_PERIOD).unref();
};

const createParent = (file) => mkdir(path.dirname(file), { recursive: true });

const openForWriting = (log) => open(log, "w");

const openLog = pipe(tap(createParent), openForWriting);

// The gc of the example comes first.
const searchPath = pipe(
  append("/node_modules/.bin"),
  (bin) => [bin, process.env.PATH],
  join(path.delimiter)
);

// On Windows, gc is a .cmd file, which only a shell can start: its arguments need quotes.
const toArguments = pipe(
  get("argv", []),
  unless(
    () => isPosix,
    map((argument) => `"${argument}"`)
  )
);

const needsShell = or(
  pipe(get("argv"), isNil),
  not(() => isPosix)
);

// argv: the arguments of the command, which is a command line for the shell without them
const start = ({ command, argv, directory, env, file }) =>
  spawn(command, toArguments({ argv }), {
    shell: needsShell({ argv }),
    detached: isPosix,
    cwd: directory,
    // The output goes straight to the log, there is nobody to answer the questions.
    stdio: ["ignore", file.fd, file.fd],
    env: {
      ...process.env,
      ...env,
      PATH: searchPath(directory),
    },
  });

// Kills the command after the timeout.
const startTimer = ({ child, timeout }) =>
  pipe(
    { isTimeout: false },
    tap((timer) => {
      timer.id = setTimeout(() => {
        timer.isTimeout = true;
        terminate(child);
      }, timeout).unref();
    })
  );

const waitForClose = ({ child }) => once(child, "close");

const waitFor = pipe(
  assign({ timer: startTimer }),
  assign({ closed: waitForClose }),
  tap(pipe(get("timer.id"), clearTimeout)),
  all({
    child: get("child"),
    code: get("closed.0"),
    signal: get("closed.1"),
    isTimeout: get("timer.isTimeout"),
  }),
  // What the command left behind when it failed: nothing is created during the cleanup.
  tap.if(
    or(not(eq(get("code"), 0)), get("isTimeout")),
    pipe(all({ child: get("child"), signal: "SIGKILL" }), killGroup)
  )
);

const toReason = switchCase(
  get("isTimeout"),
  "timeout",
  get("signal"),
  ({ signal }) => `killed by ${signal}`,
  eq(get("code"), 0),
  undefined,
  ({ code }) => `exit code ${code}`
);

// Runs the command in the directory, its output going to the log.
// Returns the reason of the failure, or undefined.
// children has the processes which are running, for killAll.
export const runCommand = ({ log, timeout, children, ...options }) =>
  pipe(
    log,
    openLog,
    (file) => ({ file, child: start({ ...options, file }) }),
    tap(({ child }) => children.add(child)),
    assign({
      reason: tryCatch(
        pipe(assign({ timeout: () => timeout }), waitFor, toReason),
        get("message")
      ),
    }),
    tap(({ child }) => children.delete(child)),
    tap(({ file }) => file.close()),
    get("reason")
  );

export const killAll = pipe((children) => [...children], forEach(terminate));
