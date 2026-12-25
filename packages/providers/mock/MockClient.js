import assert from "node:assert";
import { and, eq, get, identity, pipe, some, tap, when } from "riocuru";
import CoreClient from "@grucloud/core/CoreClient.js";
import Logger from "@grucloud/core/logger.js";

const logger = Logger({ prefix: "MockClient" });

const shouldRetryOnExceptionCreate = pipe(
  tap(() => {
    logger.debug("shouldRetryOnException");
  }),
  get("error.response"),
  and(
    eq(get("status"), 400),
    pipe(
      get("data.error.errors", []),
      some(eq(get("reason"), "resourceNotReady"))
    )
  ),
  tap(
    when(identity, () => {
      logger.info("shouldRetryOnException retrying");
    })
  )
);

export const MockClient = pipe(
  tap(({ spec, url, config }) => {
    assert(spec);
    assert(url);
    assert(config);
    assert(config.createHttpClient);
  }),
  ({ spec, url, config, findId, configDefault }) => ({
    type: "mock",
    spec,
    config,
    httpClient: config.createHttpClient({ spec, url, config }),
    findId,
    configDefault,
    findName: pipe(() => "name", get),
    shouldRetryOnExceptionCreate,
  }),
  CoreClient
);
