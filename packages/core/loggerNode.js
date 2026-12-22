import { createLogger, format, transports } from "winston";
import {
  all,
  callProp,
  eq,
  forEach,
  get,
  identity,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import fs from "fs";
const formatTimestamp = format.combine(
  format.timestamp({ format: "HH:mm:ss.SSS" }),
  format.printf(
    pipe(
      all({
        info: identity,
        suffix: pipe(
          get("splat"),
          switchCase(eq(identity, undefined), " ", String)
        ),
      }),
      ({ info, suffix }) =>
        `${info.timestamp} ${info.level.padEnd(5, " ")}: ${
          info.message
        }${suffix}`
    )
  )
);

const transportFiles = [
  {
    filename: "artifacts/grucloud-error.log",
    level: "error",
    format: formatTimestamp,
  },
  {
    filename: "artifacts/grucloud-debug.log",
    level: "debug",
    format: formatTimestamp,
  },
];

pipe(
  transportFiles,
  forEach(
    tryCatch(
      pipe(get("filename"), (filename) => {
        // Synchronous: the file transports below open these files right after.
        // An await at the top level would stop CommonJS from requiring the logger.
        // eslint-disable-next-line riocuru/no-sync
        fs.unlinkSync(filename);
      }),
      () => undefined
    )
  )
);

const logger = createLogger({
  level: "debug",
  format: format.combine(format.splat(), format.simple()),
  transports: transportFiles.map((item) => new transports.File(item)),
});

pipe(
  process.env,
  tap.if(get("CONTINUOUS_INTEGRATION"), () => {
    logger.add(
      new transports.Console({
        level: "info",
        format: formatTimestamp,
      })
    );
  })
);

const logError = (msg) => logger.error(msg);
const logInfo = (msg) => logger.info(msg);
const logDebug = (msg) => logger.debug(msg);

const loggerNode = pipe(
  get("prefix", ""),
  callProp("padEnd", 12, " "),
  (paddedPrefix) => ({
    logger,
    error: (...args) =>
      pipe(args, String, prepend(`${paddedPrefix} `), logError),
    info: (...args) => pipe(args, String, prepend(`${paddedPrefix} `), logInfo),
    debug: (...args) =>
      pipe(args, String, prepend(`${paddedPrefix} `), logDebug),
  })
);
export default loggerNode;
