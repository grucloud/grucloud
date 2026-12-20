import { createLogger, format, transports } from "winston";

const transportFiles = [
  {
    filename: "mock-server-debug.log",
    level: "debug",
    format: format.simple(),
    // Start each run with an empty log file.
    options: { flags: "w" },
  },
];

const logger = createLogger({
  level: "debug",
  format: format.combine(format.splat(), format.simple()),
  transports: [
    new transports.Console(),
    ,
    ...transportFiles.map((item) => new transports.File(item)),
  ],
});

export default ({ prefix = "" }) => {
  return logger;
};
