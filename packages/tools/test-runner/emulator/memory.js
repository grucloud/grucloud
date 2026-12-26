import {
  all,
  callProp,
  first,
  get,
  groupBy,
  isEmpty,
  map,
  maxBy,
  not,
  pipe,
  reduce,
  tap,
  tryCatch,
  unless,
} from "riocuru";

const MIB = 1024 ** 2;

// Written by the kernel, for the whole life of the container
const PEAK_FILE = "/sys/fs/cgroup/memory.peak";

const COMMAND = { AttachStdout: true, Tty: true, Cmd: ["cat", PEAK_FILE] };

const START = { Tty: true };

const failWith = (message) => Promise.reject(new Error(message));

// readPeak({ docker, name }) => the memory that the container used at most, in bytes.
// undefined when it cannot be read: the container is stopped, or the kernel is too old.
export const readPeak = tryCatch(
  ({ docker: { exec }, name }) =>
    pipe(
      { name, body: COMMAND },
      exec.create,
      all({ id: get("Id"), body: () => START }),
      exec.start,
      Number,
      tap.if(not(Number.isInteger), () => failWith("not a number"))
    ),
  () => undefined
);

const toMib = (bytes) => `${Math.round(bytes / MIB)} MiB`;

const addPeak = (...[total, { peak }]) => total + peak;

// An emulator which was replaced has several values: the highest one counts.
const maxByPort = pipe(
  groupBy(get("port")),
  (groups) => [...groups.values()],
  map(maxBy(get("peak"))),
  callProp("toSorted", (...[a, b]) => a.port - b.port)
);

const toLine = ({ emulators, used, total }) =>
  `Memory used at most: ${emulators}. Together ${toMib(used)}, of the ${toMib(
    total
  )} of Docker`;

// toMemoryText([{ port, peak, total }]) => what to display, "" without any value
export const toMemoryText = unless(
  isEmpty,
  pipe(
    all({ peaks: maxByPort, total: pipe(first, get("total")) }),
    all({
      emulators: pipe(
        get("peaks"),
        map(({ port, peak }) => `${port} ${toMib(peak)}`),
        callProp("join", ", ")
      ),
      used: pipe(get("peaks"), reduce(addPeak, 0)),
      total: get("total"),
    }),
    toLine
  )
);

// Nothing when no value could be read
export const showMemory = pipe(
  toMemoryText,
  tap.if(not(isEmpty), (text) => console.log(text))
);
