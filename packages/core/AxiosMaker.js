import Axios from "axios";
import createLogger from "./logger.js";
import { assign, pipe } from "riocuru";
import { retryCallOnError } from "./Retry.js";
const logger = createLogger({ prefix: "AxiosMaker" });

const AxiosMaker = ({
  baseURL,
  httpsAgent,
  onHeaders = () => ({}),
  contentType = "application/json",
  timeout = 30e3,
}) => {
  const axios = Axios.create({
    baseURL,
    timeout,
    withCredentials: true,
    httpsAgent,
  });

  axios.interceptors.request.use(
    function (config) {
      const { method, baseURL = "", url } = config;
      logger.debug(`axios request ${method} ${baseURL}${url}`);
      //config.data && logger.debug(tos(config.data));
      return {
        ...config,
        headers: {
          ...config.headers,
          ...onHeaders(),
          "Content-Type": contentType,
        },
      };
    },
    function (error) {
      logger.debug(`axios request error ${error}, ${error.config.url}`);
      return Promise.reject(error);
    }
  );

  axios.interceptors.response.use(
    function (response) {
      const { config, status } = response;
      const { method, baseURL = "", url } = config;
      logger.debug(`axios response ${status}, ${method} ${baseURL}${url}`);
      return response;
    },
    function (error) {
      const { response, config } = error;
      const { status } = response;
      const { method, baseURL = "", url } = config;
      logger.info(`axios response ${status}, ${method} ${baseURL}${url}`);
      return Promise.reject(error);
    }
  );

  return pipe(
    () => axios,
    assign({
      get:
        () =>
        (...args) =>
          pipe(
            () => ({
              name: `get url ${args[0]}`,
              fn: () => axios.get(...args),
              config: { retryDelay: 10e3 },
            }),
            retryCallOnError
          )(),
      post:
        () =>
        (...args) =>
          pipe(
            () => ({
              name: `post url ${args[0]}`,
              fn: () => axios.post(...args),
              config: { retryDelay: 10e3 },
            }),
            retryCallOnError
          )(),
    })
  )();
};
export default AxiosMaker;
export { AxiosMaker as "module.exports" };
