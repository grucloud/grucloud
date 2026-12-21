import assert from "node:assert";
import Koa from "koa";
import Router from "@koa/router";
import shortid from "shortid";
import Chance from "chance";
const chance = Chance();
import Promise from "bluebird";
import { koaBody } from "koa-body";
import Logger from "./logger.js";
const logger = Logger({ prefix: "MockServer" });
import {
  all,
  callProp,
  get,
  identity,
  map,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
const portDefault = 7089;

export { portDefault };

const delayMs = (promiseLib) => (ms) => promiseLib.delay(ms);

const seedRoute =
  (mapRoutes) =>
  ({ route, objects }) =>
    pipe(
      () => mapRoutes.get(route),
      tap((mapResources) => {
        assert(mapResources, `mapResources: no route ${route}`);
      }),
      (mapResources) =>
        pipe(
          objects,
          map((object) =>
            pipe(
              () => shortid.generate(),
              tap((id) => {
                mapResources.set(id, { ...object, id });
              })
            )()
          )
        )
    )();

const respond = ({ context, id }) =>
  switchCase(
    Boolean,
    (data) => {
      context.body = { id, data };
      context.status = 200;
    },
    () => {
      context.status = 404;
    }
  );

const handleGetAll =
  ({ mapRoutes, path }) =>
  (context) =>
    pipe(
      mapRoutes,
      callProp("get", path),
      callProp("values"),
      Array.from,
      tap((body) => {
        context.body = body;
        logger.debug(`get ${path}, result: ${JSON.stringify(body)}`);
        context.status = 200;
        //  context.status = 500;
      })
    );

const handleGetOne =
  ({ mapRoutes, path }) =>
  (context) =>
    pipe(
      context,
      get("params.id"),
      tap((id) => {
        logger.debug(`get ${path}, id: ${id}`);
      }),
      (id) =>
        pipe(
          mapRoutes,
          callProp("get", path),
          callProp("get", id),
          respond({ context, id })
        )
    );

const handleDelete =
  ({ mapRoutes, path }) =>
  (context) =>
    pipe(
      context,
      get("params.id"),
      tap((id) => {
        logger.debug(`delete path: ${path}, id: ${id}`);
      }),
      (id) =>
        pipe(
          mapRoutes,
          callProp("get", path),
          (mapResources) =>
            pipe(
              mapResources,
              callProp("get", id),
              tap(() => {
                mapResources.delete(id);
              }),
              respond({ context, id })
            )
        )
    );

const handlePost =
  ({ mapRoutes, path }) =>
  (context) =>
    pipe(
      () => shortid.generate(),
      tap((id) => {
        logger.debug(`post path: ${path}, id: ${id}`);
      }),
      (id) =>
        pipe(
          mapRoutes,
          callProp("get", path),
          tap((mapResources) => {
            mapResources.set(id, { id, ...context.request.body });
            //TODO hook to transform input into created object
            context.body = { id, data: mapResources.get(id) };
            context.status = 200;
          })
        )
    )();

const createRouter =
  (mapRoutes) =>
  ({ path }) =>
    pipe(
      tap(() => {
        logger.info(`createRouter ${path}`);
      }),
      () => new Router(),
      tap((router) => {
        router
          .get(`${path}`, handleGetAll({ mapRoutes, path }))
          .get(path, `${path}/:id`, handleGetOne({ mapRoutes, path }))
          .del(path, `${path}/:id`, handleDelete({ mapRoutes, path }))
          .post(`${path}`, handlePost({ mapRoutes, path }));
      })
    )();

const configureMockServer = ({ config, koa, routes, mapRoutes }) => {
  koa.use(koaBody());

  koa.use((ctx, next) =>
    pipe(
      () => new Date(),
      tap(() => {
        logger.debug(`${ctx.method} ${ctx.url} begins`);
      }),
      tap(() => next()),
      (start) => {
        logger.debug(
          `${ctx.method} ${ctx.url} ends in ${new Date() - start}ms, code: ${
            ctx.status
          }`
        );
      }
    )()
  );

  koa.use((ctx, next) =>
    pipe(
      next,
      when(
        () => config.delay,
        pipe(
          () => chance.integer(config.delay),
          tap((delay) => {
            logger.debug(`${ctx.method} ${ctx.url} delay ${delay}`);
          }),
          delayMs(Promise)
        )
      )
    )()
  );

  routes.map((route) => mapRoutes.set(route, new Map()));

  pipe(config, get("seeds", []), map(seedRoute(mapRoutes)));

  routes.forEach((route) =>
    koa.use(createRouter(mapRoutes)({ path: route }).routes())
  );
};

const createStart =
  ({ koa, port, serverState }) =>
  () =>
    new Promise((resolve) => {
      serverState.httpHandle = koa.listen(port, () => {
        logger.info(`start on port ${port}`);
        resolve();
      });
    });

const createStop =
  ({ serverState }) =>
  () =>
    pipe(
      () => serverState.httpHandle,
      when(
        Boolean,
        (handle) =>
          new Promise((resolve) => {
            handle.close(() => {
              resolve();
            });
          })
      )
    )();

export const MockServer = pipe(
  all({
    config: identity,
    koa: () => new Koa(),
    routes: get("routes"),
    port: get("port", portDefault),
    serverState: () => ({ httpHandle: undefined }),
    mapRoutes: () => new Map(),
  }),
  tap(configureMockServer),
  ({ koa, port, serverState }) => ({
    start: createStart({ koa, port, serverState }),
    stop: createStop({ serverState }),
  })
);
