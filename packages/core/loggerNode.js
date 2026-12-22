import { createLogger, format, transports } from "winston";
import {
  eq,
  forEach,
  get,
  identity,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import fs from "fs";
const formatTimestamp = format.combine(
  format.timestamp({ format: "HH:mm:ss.SSS" }),
  format.printf(
    (info) =>
      `${info.timestamp} ${info.level.padEnd(5, " ")}: ${info.message}` +
      pipe(info, get("splat"), switchCase(eq(identity, undefined), " ", String))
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
      () => {}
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

const loggerNode = ({ prefix = "" }) => {
  return {
    logger,
    error: (...args) => {
      const msg = `${prefix.padEnd(12, " ")} ${args}`;
      return logger.error(msg);
    },
    info: (...args) => {
      const msg = `${prefix.padEnd(12, " ")} ${args}`;
      return logger.info(msg);
    },
    debug: (...args) => {
      const msg = `${prefix.padEnd(12, " ")} ${args}`;
      return logger.debug(msg);
    },
  };
};
export default loggerNode;
