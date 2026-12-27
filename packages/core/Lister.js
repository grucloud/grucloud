import assert from "assert";
import createLogger from "./logger.js";
import {
  all,
  assign,
  eq,
  filter,
  filterOut,
  find,
  get,
  identity,
  includes,
  isEmpty,
  isFunction,
  map,
  pipe,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { logError } from "./Common.js";
const logger = createLogger({ prefix: "Lister" });

const STATES = {
  WAITING: "WAITING",
  RUNNING: "RUNNING",
  ERROR: "ERROR",
  DONE: "DONE",
};

const makeRunItem =
  ({ onStateChange, resultMap }) =>
  ({ onEnd, inputsFiltered }) =>
  ({ meta, key, isUp = () => true, executor }) =>
    pipe(
      tap(() => {
        assert(onEnd);
        assert(key);
        assert(executor);
        assert(inputsFiltered);
        // logger.debug(`runItem key: ${key}`);
      }),
      tryCatch(
        pipe(
          tap(
            pipe(
              () => ({ key, meta, nextState: STATES.RUNNING }),
              onStateChange
            )
          ),
          () => ({ results: [...resultMap.values()] }),
          executor,
          tap(
            pipe(
              (result) => ({ key, meta, result, nextState: STATES.DONE }),
              onStateChange
            )
          )
        ),
        (error) =>
          pipe(
            tap(() => {
              logger.error(`runItem error with key: ${key}`);
              logError({ prefix: "runItem", error });
              onStateChange({ key, meta, nextState: STATES.ERROR, error });
            }),
            () => ({ key, error })
          )()
      ),
      tap((result) => {
        resultMap.set(key, result);
      }),
      onEnd({ inputsFiltered, key, isUp })
    )();

const makeOnEnd =
  ({ runItem, resultMap }) =>
  ({ inputsFiltered, key, isUp, meta }) =>
  (result) =>
    pipe(
      tap(() => {
        assert(inputsFiltered);
      }),
      () => inputsFiltered,
      //Exclude the current resource
      filterOut(eq(get("key"), key)),
      // Find resources that depends on the one that just ended
      filter(pipe(get("dependsOn"), includes(key))),
      switchCase(
        isUp,
        map.pool(5, (entry) =>
          pipe(
            () => entry,
            get("dependsOn"),
            // Remove from the dependsOn array the one that just ended
            filterOut(includes(key)),
            tap((updatedDependsOn) => {
              // logger.debug(
              //   `Lister onEnd ${entry.key}, new updatedDependsOn: ${updatedDependsOn}`
              // );
              entry.dependsOn = updatedDependsOn;
            }),
            tap.if(isEmpty, () =>
              pipe(
                entry,
                runItem({
                  inputsFiltered,
                  onEnd: makeOnEnd({ runItem, resultMap }),
                })
              )
            )
          )()
        ),
        map((entry) =>
          pipe(
            () => entry,
            tap(() => {
              logger.debug(`Lister ${key} is not up`, entry);
              assert(entry.key);
            }),
            () =>
              resultMap.set(entry.key, {
                ...entry.meta,
                error: `Dependency ${key} is not up`,
                errorClass: "Dependency",
              })
          )()
        )
      )
      // tap((result) => {
      //   logger.debug(`Lister onEnd ${key}`);
      // }),
    )();

export const Lister =
  ({ onStateChange, name, poolSize = 20 }) =>
  (inputs) =>
    pipe(
      tap(() => {
        assert(Array.isArray(inputs));
        assert(isFunction(onStateChange));
      }),
      () => ({ resultMap: new Map() }),
      assign({
        runItem: pipe(
          all({
            onStateChange: () => onStateChange,
            resultMap: get("resultMap"),
          }),
          makeRunItem
        ),
      }),
      assign({
        onEnd: makeOnEnd,
      }),
      ({ resultMap, runItem, onEnd }) =>
        pipe(
          () => inputs,
          map(
            assign({
              dependsOn: pipe(
                get("dependsOn"),
                filter((dependsOn) =>
                  pipe(() => inputs, find(eq(get("key"), dependsOn)))()
                )
              ),
            })
          ),
          (inputsFiltered) =>
            pipe(
              () => inputsFiltered,
              //TODO we could have items in dependsOn as long as they are not on the plan
              filter(pipe(get("dependsOn"), isEmpty)),
              tap((params) => {
                logger.debug(
                  `Lister run: start ${size(params)}/${inputs.length}`
                );
              }),
              // tap.if(isEmpty, () => {
              //   assert(false, `all resources has dependsOn, plan: ${tos({ inputs })}`);
              // }),
              map.pool(poolSize, runItem({ onEnd, inputsFiltered })),
              () => inputs,
              map(({ key }) => resultMap.get(key)),
              all({ error: some(get("error")), results: identity }),
              tap.if(get("error.stack"), ({ error }) => {
                logger.error(error.stack);
              })
            )()
        )()
    )();
