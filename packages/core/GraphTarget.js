import assert from "assert";
import {
  all,
  callProp,
  filterOut,
  flatMap,
  get,
  groupBy,
  isIn,
  map,
  or,
  pipe,
  tap,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import {
  buildGraph,
  buildProviderFrame,
  formatNamespace,
  formatNodeName,
} from "./GraphCommon.js";
const logger = createLogger({ prefix: "GraphTarget" });

const idOf = ({ type, name }) => `${type}::${name}`;

const buildBox = all({
  id: idOf,
  type: ({ group, type }) => `${group}::${type}`,
  name: pipe(get("name"), formatNodeName),
});

const buildNamespaceFrame = ([namespace, resources]) => ({
  title: formatNamespace(namespace),
  boxes: resources.map(buildBox),
});

const buildArrow = (resource) => (dependency) => ({
  from: idOf(resource),
  to: idOf(dependency),
});

const matchesAny = (list) =>
  or(
    pipe(get("group"), isIn(list)),
    pipe(get("type"), isIn(list)),
    pipe(get("groupType"), isIn(list))
  );

const excludeResources = (list = []) => filterOut(matchesAny(list));

const buildFrameTarget = ({ typesExclude }) =>
  pipe(
    all({
      providerName: get("name"),
      frames: pipe(
        callProp("getTargetResources"),
        excludeResources(typesExclude),
        groupBy("namespace"),
        Array.from,
        map(buildNamespaceFrame)
      ),
    }),
    buildProviderFrame
  );

const buildResourceArrows =
  ({ typesExclude }) =>
  (resource) =>
    pipe(
      resource,
      callProp("getDependencyList"),
      tap((deps) => {
        assert(Array.isArray(deps));
      }),
      excludeResources(typesExclude),
      map(buildArrow(resource))
    );

const buildArrowsTarget = ({ typesExclude }) =>
  pipe(
    callProp("getTargetResources"),
    excludeResources(typesExclude),
    flatMap(buildResourceArrows({ typesExclude }))
  );

export const buildGraphTarget = ({ providers, options }) =>
  pipe(
    tap(() => {
      assert(providers);
      logger.info(`buildGraphTarget ${tos(options)}`);
    }),
    () => providers,
    all({
      options: () => options,
      frames: map(buildFrameTarget(options)),
      arrows: flatMap(buildArrowsTarget(options)),
    }),
    buildGraph,
    tap(() => {
      logger.info(`buildGraphTarget done`);
    })
  )();
