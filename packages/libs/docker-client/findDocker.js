import { homedir } from "node:os";
import path from "node:path";
import {
  find,
  get,
  map,
  pick,
  pipe,
  switchCase,
  tryCatch,
  when,
} from "riocuru";
import { DockerClient } from "./dockerClient.js";

const UNIX = "unix://";

const TIMEOUT = 5e3;

// Docker on Linux, Docker Desktop, then colima
const defaultSockets = () => [
  "/var/run/docker.sock",
  path.join(homedir(), ".docker/run/docker.sock"),
  path.join(homedir(), ".colima/default/docker.sock"),
];

// Only the socket of DOCKER_HOST when it is set, as the docker command does
const listSockets = switchCase(
  () => process.env.DOCKER_HOST,
  () => [process.env.DOCKER_HOST.replace(UNIX, "")],
  defaultSockets
);

const isWorking = tryCatch(
  pipe(
    (socketPath) => ({ socketPath, timeout: TIMEOUT }),
    DockerClient,
    ({ system }) => system.info(),
    () => true
  ),
  () => false
);

const findSocket = pipe(
  listSockets,
  map((socketPath) =>
    pipe(socketPath, isWorking, (works) => ({ socketPath, works }))
  ),
  find(get("works"))
);

// The client of the Docker which runs on this computer, or undefined
export const findDocker = pipe(
  () => undefined,
  findSocket,
  when(Boolean, pipe(pick(["socketPath"]), DockerClient))
);
