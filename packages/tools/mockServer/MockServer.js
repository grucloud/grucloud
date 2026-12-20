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
import { callProp, get, map, pipe, switchCase, tap, when } from "riocuru";
const portDefault = 7089;

export { portDefault };

export const MockServer = (config) => {
  const koa = new Koa();
  const { routes } = config;
  const port = config.port || portDefault;
  let httpHandle;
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
          (delay) => Promise.delay(delay)
        )
      )
    )()
  );

  const mapRoutes = new Map();
  routes.map((route) => mapRoutes.set(route, new Map()));

  pipe(
    config,
    get("seeds", []),
    map(({ route, objects }) => {
      const mapResources = mapRoutes.get(route);
      assert(mapResources, `mapResources: no route ${route}`);

      pipe(
        objects,
        map((object) => {
          const id = shortid.generate();
          mapResources.set(id, { ...object, id });
        })
      );
    })
  );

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

  const createRouter = ({ path }) => {
    logger.info(`createRouter ${path}`);
    return new Router()
      .get(`${path}`, (context) => {
        const mapResources = mapRoutes.get(path);
        context.body = [...mapResources.values()];
        logger.debug(`get ${path}, result: ${JSON.stringify(context.body)}`);
        context.status = 200;
        //  context.status = 500;
      })
      .get(path, `${path}/:id`, (context) => {
        const {
          params: { id },
        } = context;
        logger.debug(`get ${path}, id: ${id}`);

        pipe(
          mapRoutes,
          callProp("get", path),
          callProp("get", id),
          respond({ context, id })
        );
      })
      .del(path, `${path}/:id`, (context, next) => {
        const {
          params: { id },
        } = context;
        const mapResources = mapRoutes.get(path);
        const data = mapResources.get(id);
        logger.debug(`delete path: ${path}, id: ${id}`);

        mapResources.delete(id);
        pipe(data, respond({ context, id }));
      })
      .post(`${path}`, (context) => {
        const { request } = context;
        const { body } = request;
        const mapResources = mapRoutes.get(path);
        const id = shortid.generate();
        logger.debug(`post path: ${path}, id: ${id}`);

        mapResources.set(id, { id, ...body });
        //TODO hook to transform input into created object
        context.body = { id, data: mapResources.get(id) };
        context.status = 200;
      });
  };

  routes.forEach((route) => koa.use(createRouter({ path: route }).routes()));

  const start = () =>
    new Promise((resolve) => {
      httpHandle = koa.listen(port, () => {
        logger.info(`start on port ${port}`);
        resolve();
      });
    });

  const stop = () =>
    pipe(
      () => httpHandle,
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

  return {
    start,
    stop,
  };
};
