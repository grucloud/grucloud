import assert from "assert";
import {
  all,
  and,
  callProp,
  find,
  first,
  get,
  identity,
  isEmpty,
  pipe,
  tap,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { Cli } from "./cli/cliCommands.js";
const logger = createLogger({ prefix: "TestUtils" });

const isPlanEmpty = and(
  pipe(get("resultDestroy"), isEmpty),
  pipe(get("resultCreate"), isEmpty)
);

const testList = ({ provider }) =>
  pipe(
    () => provider.listLives(),
    get("results"),
    tap((livesAll) => {
      assert(!isEmpty(livesAll));
    }),
    (livesAll) => ({ provider, livesAll }),
    tap(testListByName),
    tap(testListById),
    tap(testListByType)
  )();

const testListByName = ({ provider, livesAll }) => {
  //Filter By Name
  const name = pipe(
    livesAll,
    first,
    get("resources"),
    find(get("name")),
    get("name")
  );
  assert(name);
  //TODO
  const { results: liveByName } = provider.listLives({
    options: {
      name,
    },
  });
  assert(!isEmpty(liveByName));
  assert.equal(liveByName[0].resources[0].name, name);
};

const testListById = ({ provider, livesAll }) => {
  //Filter By Id
  const { id } = livesAll[0].resources[0];
  assert(id);
  const { results: live } = provider.listLives({
    options: {
      id,
    },
  });
  assert(!isEmpty(live));
  assert.equal(live[0].resources[0].id, id);
};

const testListByType = ({ provider, livesAll }) => {
  //Filter By Type
  const { type } = livesAll[0];
  const { results: liveByType } = provider.listLives({
    options: { types: [type] },
  });
  assert.equal(liveByType.length, 1, tos(liveByType));
  assert.equal(liveByType[0].type, type);
};

const testDestroyByName = ({ provider, lives }) => {
  const { name } = lives.results[0].resources[0];
  assert(name);
  //TODO
  const plans = provider.planFindDestroy({
    lives,
    options: {
      name,
    },
  });
  assert.equal(plans.length, 1, tos(plans));
  assert.equal(plans[0].resource.name, name);
};

const testDestroyById = ({ provider, lives }) => {
  const { id } = lives.results[0].resources[0];
  assert(id);
  const plans = provider.planFindDestroy({
    lives,
    options: {
      id,
    },
  });
  assert.equal(plans.length, 1);
  assert.equal(plans[0].resource.id, id);
};

const testDestroyByType = ({ provider, lives }) => {
  const { type } = lives.results[0];
  const plans = provider.planFindDestroy({
    lives,
    options: {
      types: [type],
    },
  });
  assert(!isEmpty(plans));
  assert.equal(plans[0].resource.type, type);
};

const testPlanDestroy = ({ provider, types = [], full = false }) =>
  pipe(
    tap(() => {
      logger.debug(`testPlanDestroy ${provider.name}`);
    }),
    () => ({ createStack: () => ({ provider }) }),
    Cli,
    tap.if(
      () => full,
      pipe(
        () => ({
          options: {
            our: true,
            canBeDeleted: true,
            types,
          },
        }),
        provider.listLives,
        tap((lives) => {
          assert(!isEmpty(lives));
        }),
        (lives) => ({ provider, lives }),
        tap(testDestroyByName),
        tap(testDestroyById),
        tap(testDestroyByType)
      )
    ),
    tap(
      pipe(
        callProp("planDestroy", { commandOptions: { force: true, types } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(
      pipe(
        callProp("planQuery", { commandOptions: {} }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(
      pipe(
        callProp("list", { commandOptions: { our: true, types } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(() => {
      logger.debug(`testPlanDestroy ${provider.name} DONE`);
    })
  )();

export const testPlanDeploy = ({
  provider,
  types = [],
  full = false,
  destroy = true,
}) =>
  pipe(
    () => ({ createStack: () => ({ provider }) }),
    Cli,
    tap.if(
      () => destroy,
      pipe(
        callProp("planDestroy", { commandOptions: { force: true, types } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(
      pipe(
        callProp("list", { commandOptions: { our: true, types } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(
      pipe(
        callProp("planQuery", { commandOptions: {} }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    all({
      cli: identity,
      resultApply: pipe(
        callProp("planApply", { commandOptions: { force: true } }),
        tap((resultApply) => {
          assert(!resultApply.error);
        })
      ),
    }),
    tap(
      pipe(
        get("cli"),
        callProp("list", { commandOptions: { our: true, types } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap(
      pipe(
        get("cli"),
        callProp("planQuery", { commandOptions: { force: true } }),
        tap((result) => {
          assert(!result.error);
        })
      )
    ),
    tap.if(
      () => full,
      pipe(
        () => ({ provider }),
        testList,
        () => provider.listTargets()
      )
    ),
    get("resultApply")
  )();

export { isPlanEmpty, testPlanDestroy };
