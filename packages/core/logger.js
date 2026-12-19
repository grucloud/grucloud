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

const logger = ({ prefix = "" }) => {
  if (isBrowser()) {
    return LoggerBrowser({ prefix });
  } else {
    //return LoggerBrowser({ prefix });
    return createLoggerNode({ prefix });
  }
};
export default logger;
export { logger as "module.exports" };
