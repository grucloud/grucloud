import { once } from "node:events";
import net from "node:net";
import {
  callProp,
  eq,
  forEach,
  get,
  lt,
  pipe,
  reject,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";

// Two runs on the same emulator would destroy each other's resources, and the first one
// to end would stop the emulator of the other. A run listens on a port for each of its
// emulators: the system frees it when the process ends, also when it is killed.

const HOST = "127.0.0.1";

// The system gives the ports from 49152 to any program: a reservation never uses them
const FIRST_DYNAMIC_PORT = 49152;

const OFFSET = 10e3;

// "9297" => 19297
export const toReservedPort = pipe(
  Number,
  switchCase(
    lt(FIRST_DYNAMIC_PORT - OFFSET - 1),
    (port) => port - 2 * OFFSET,
    (port) => port + OFFSET
  )
);

const waitListening = (server) => once(server, "listening");

const listen = pipe(
  toReservedPort,
  (port) => net.createServer().listen({ host: HOST, port }),
  // The reservation does not keep the process alive
  callProp("unref"),
  tap(waitListening)
);

const toUsedError = (port) =>
  new Error(
    `The emulator on port ${port} is used by another run, a "git push" for instance. Wait for its end, or choose other ports with --emulator`
  );

const reserve = tryCatch(listen, (error, port) =>
  pipe(
    error,
    when(eq(get("code"), "EADDRINUSE"), () => toUsedError(port)),
    reject
  )
);

// reserveEmulators(["9297", "9298"]) fails when another run uses one of them
export const reserveEmulators = forEach.series(reserve);
