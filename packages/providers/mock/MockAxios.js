import assert from "node:assert";
import urljoin from "url-join";
import MockAdapter from "axios-mock-adapter";
import { callProp, get, pipe, tap, tryCatch } from "riocuru";
import Logger from "@grucloud/core/logger.js";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";
import { tos } from "@grucloud/core/tos.js";

const logger = Logger({ prefix: "MockAxios" });
const BASE_URL = "http://localhost:8089";

const idFromUrl = pipe(get("url"), callProp("replace", "/", ""));

export const createAxiosMock = ({ config, url, spec }) => {
  const { type } = spec;
  assert(type);
  assert(url);
  const { mockCloud } = config;
  assert(mockCloud);

  const axios = AxiosMaker({
    baseURL: urljoin(BASE_URL, url),
    onHeaders: () => ({}),
  });

  const mock = new MockAdapter(axios);
  mock.onGet(/^\/.+/).reply(
    pipe(
      idFromUrl,
      tryCatch(
        pipe(
          tap((id) => {
            logger.debug(`mock onGet id: ${id}`);
          }),
          (id) => ({ type, id }),
          mockCloud.onGet,
          (data) => [200, data]
        ),
        (error, id) => {
          logger.debug(`mock onGet id: ${id} not found`);
          return [404];
        }
      )
    )
  );
  mock.onGet("").reply(
    pipe(
      tap(() => {
        logger.debug(`mock onGet list`);
      }),
      () => ({ type }),
      mockCloud.onList,
      (data) => [200, data]
    )
  );
  mock.onGet().reply(() => {
    logger.error(`mock onGet all`);
    return [500];
  });
  mock.onPost("").reply(
    pipe(
      get("data"),
      tap((data) => {
        logger.debug(`mock onPost: ${tos(data)}`);
      }),
      tryCatch(
        pipe(
          JSON.parse,
          (payload) => ({ type, payload }),
          mockCloud.onCreate,
          (data) => [200, data]
        ),
        (error) => {
          logger.error(`mock onPost: ${tos(error)}`);
          return [500];
        }
      )
    )
  );
  mock.onPatch().reply(({ data }) => {
    logger.debug(`mock onPatch: ${tos(data)}`);
    return [200, {}];
  });
  mock.onDelete(/^\/.+/).reply(
    pipe(
      idFromUrl,
      (id) => ({ type, id }),
      mockCloud.onDestroy,
      (data) => [200, data]
    )
  );
  return axios;
};
