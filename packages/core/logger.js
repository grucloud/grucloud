import { pipe, switchCase } from "riocuru";
import createLoggerNode from "./loggerNode.js";

const LoggerBrowser = ({ prefix }) => {
  return {
    logger: { end: () => {} },
    error: (...args) => console.error(`${prefix.padEnd(12, " ")} ${args}`),
    info: (...args) => console.log(`${prefix.padEnd(12, " ")} ${args}`),
    debug: (...args) => console.log(`${prefix.padEnd(12, " ")} ${args}`),
  };
};

const isBrowser = () => "window" in globalThis;

const logger = ({ prefix = "" }) =>
  pipe({ prefix }, switchCase(isBrowser, LoggerBrowser, createLoggerNode));
export default logger;
