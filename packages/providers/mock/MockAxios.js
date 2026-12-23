import assert from "node:assert";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";
import MockAdapter from "axios-mock-adapter";
import { callProp, get, objOf, pipe, tap, tryCatch } from "riocuru";
import Logger from "@grucloud/core/logger.js";
import Axios from "axios";
import { tos } from "@grucloud/core/tos.js";

const logger = Logger({ prefix: "MockAxios" });
const BASE_URL = "http://localhost:8089";

const idFromUrl = pipe(get("url"), callProp("replace", "/", ""));
const ok = (data) => [200, data];

const register =
  ({ type, mockCloud }) =>
  (mock) => {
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
            ok
          ),
          pipe(
            tap((error, id) => {
              logger.debug(`mock onGet id: ${id} not found`);
            }),
            () => [404]
          )
        )
      )
    );
    mock.onGet("").reply(
      pipe(
        tap(() => {
          logger.debug("mock onGet list");
        }),
        () => ({ type }),
        mockCloud.onList,
        ok
      )
    );
    mock.onGet().reply(
      pipe(
        tap(() => {
          logger.error("mock onGet all");
        }),
        () => [500]
      )
    );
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
            ok
          ),
          pipe(
            tap((error) => {
              logger.error(`mock onPost: ${tos(error)}`);
            }),
            () => [500]
          )
        )
      )
    );
    mock.onPatch().reply(
      pipe(
        tap(({ data }) => {
          logger.debug(`mock onPatch: ${tos(data)}`);
        }),
        () => [200, {}]
      )
    );
    mock
      .onDelete(/^\/.+/)
      .reply(pipe(idFromUrl, (id) => ({ type, id }), mockCloud.onDestroy, ok));
  };

export const createAxiosMock = ({
  config: { mockCloud },
  url,
  spec: { type },
}) =>
  pipe(
    url,
    tap(() => {
      assert(type);
      assert(url);
      assert(mockCloud);
    }),
    joinUrl(BASE_URL),
    objOf("baseURL"),
    Axios.create,
    tap(pipe((axios) => new MockAdapter(axios), register({ type, mockCloud })))
  );
