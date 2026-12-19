import { createLogger, format, transports } from "winston";
import fs from "node:fs";

const transportFiles = [
  {
    filename: "mock-server-debug.log",
    level: "debug",
    format: format.simple(),
  },
];

transportFiles.forEach((item) => {
  try {
    fs.unlinkSync(item.filename);
  } catch (error) {}
});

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
