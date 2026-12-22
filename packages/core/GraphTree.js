import assert from "assert";
import {
  all,
  callProp,
  flatten,
  groupBy,
  isEmpty,
  map,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  tap,
  unless,
  values,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
const logger = createLogger({ prefix: "GraphTree" });

// https://plantuml.com/mindmap-diagram
const repeat = ({ depth, symbol = "+" }) => symbol.repeat(depth);

// Alternate the symbol from one provider to the next.
const symbolOf = switchCase((index) => index % 2, "-", "+");

const buildPerType = ({ options, type, depth = 4, symbol, resources }) =>
  pipe(
    () => resources,
    all({
      typeLabel: (resources) =>
        `${repeat({ depth, symbol })} ${type} (${size(resources)})`,
      resourcesLabel: pipe(
        pluck("name"),
        map(prepend(`${repeat({ depth: depth + 1, symbol })} `))
      ),
    }),
    switchCase(
      () => options.full,
      ({ typeLabel, resourcesLabel }) => [typeLabel, ...resourcesLabel],
      ({ typeLabel }) => [typeLabel]
    )
  )();

const buildPerGroup = ({ options, group, resources, depth = 3, symbol }) =>
  pipe(
    tap(() => {
      assert(resources);
    }),
    () => resources,
    groupBy("type"),
    map.entries(([type, resourcesPerType]) => [
      type,
      buildPerType({
        options,
        type,
        depth: depth + 1,
        symbol,
        resources: resourcesPerType,
      }),
    ]),
    values,
    flatten,
    unless(
      () => isEmpty(group),
      (results) => [`${repeat({ depth, symbol })} ${group}`, ...results]
    ),
    tap((result) => {
      assert(result);
    })
  )();

const buildPerProvider =
  ({ options, depth = 2, symbol, index }) =>
  (provider) =>
    pipe(
      tap(() => {
        logger.debug(`${provider.name} ${index}`);
      }),
      () => provider.getTargetResources(),
      groupBy("group"),
      tap((resources) => {
        assert(resources);
      }),
      map.entries(([group, resources]) => [
        group,
        buildPerGroup({
          group,
          depth: pipe(group, switchCase(isEmpty, depth, depth + 1)),
          symbol,
          options,
          resources,
        }),
      ]),
      values,
      flatten,
      tap((result) => {
        assert(result);
      }),
      callProp("join", "\n"),
      prepend(`${repeat({ depth, symbol })} ${provider.name}\n`)
    )();

const doBuildGraphTree = ({ root = "Infra", providers, options }) =>
  pipe(
    () => [
      `+ ${root}`,
      ...pipe(
        providers,
        map((provider, index) =>
          pipe(
            provider,
            buildPerProvider({ options, depth: 2, symbol: symbolOf(index) })
          )
        )
      ),
    ],
    callProp("join", "\n")
  )();

export const buildGraphTree = ({ providers, options }) =>
  pipe(
    tap(() => {
      assert(providers);
      logger.info(`buildGraphTree ${tos(options)}`);
    }),
    () => `@startmindmap
title Resources for project ${options.title}
skinparam monochrome true
${doBuildGraphTree({ providers, options })}
@endmindmap`,
    tap((result) => {
      logger.info(`buildGraphTree done`);
    })
  )();
