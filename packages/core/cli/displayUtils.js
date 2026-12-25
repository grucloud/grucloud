import assert from "assert";
import util from "node:util";
import { drawTable } from "@grucloud/cli-table";
import { stringify } from "./json2yaml.js";
import {
  all,
  and,
  append,
  applyTo,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  forEach,
  get,
  gt,
  identity,
  isEmpty,
  last,
  lt,
  map,
  not,
  or,
  pipe,
  pluck,
  prepend,
  reduce,
  size,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import createLogger from "../logger.js";
import { planToResourcesPerType } from "../Common.js";
import { displayType } from "../ProviderCommon.js";
const style = (format) => (value) => util.styleText(format, String(value));
const red = style("red");
const green = style("green");
const yellow = style("yellow");

const logger = createLogger({ prefix: "Display" });

const hasPlan = or(
  pipe(get("newOrUpdate"), not(isEmpty)),
  pipe(get("destroy"), not(isEmpty))
);

const displayManagedByUs = switchCase(
  get("managedByUs"),
  pipe(() => "Yes", green),
  pipe(() => "NO", red)
);

// Some terminals have 0 columns: their width is unknown.
const getColumnSize = () =>
  pipe(process, get("stdout.columns"), unless(lt(0), 140));

const maxGroupTypeLength = pipe(
  pluck("groupType"),
  reduce((max, item) => Math.max(max, size(item)), 0)
);

const summaryColWidths = pipe(
  maxGroupTypeLength,
  (length) => length + 2,
  (typeLength) => [typeLength, getColumnSize() - typeLength - 6]
);

// A row whose only cell spans the two columns
const wideRow = (content) => [{ colSpan: 2, content }];

const printTable = ({ rows, colWidths, wordWrap }) =>
  pipe(rows, drawTable({ colWidths, wordWrap }), tap(console.log));

const errorRows = switchCase(
  get("error"),
  ({ error }) => [wideRow(red(error))],
  []
);

const listSummaryRow = ({ groupType, resources }) =>
  pipe(
    resources,
    tap(() => {
      assert(groupType);
      assert(Array.isArray(resources), `no resources for type ${groupType}`);
    }),
    filterOut((resource) => resource.hideResource?.()),
    pluck("displayName"),
    callProp("join", "\n"),
    (content) => [groupType, content]
  );

const listSummaryRows = ({ providerName, error, results }) =>
  pipe(
    results,
    filterOut(get("error")),
    map(listSummaryRow),
    filterOut(pipe(last, isEmpty)),
    (rows) => [wideRow(yellow(providerName)), ...errorRows({ error }), ...rows]
  );

export const displayListSummary = pipe(
  tap((input) => {
    console.log("List Summary:");
    assert(input);
  }),
  map(
    pipe(
      tap(({ providerName }) => {
        assert(providerName);
        console.log(`Provider: ${providerName}`);
      }),
      all({
        rows: listSummaryRows,
        colWidths: pipe(get("results"), summaryColWidths),
      }),
      printTable
    )
  )
);

const resourcesPerTypeRow = ({ colorName }) =>
  all([
    pipe(displayType, style([colorName, "bold"])),
    pipe(
      get("resources"),
      pluck("displayName"),
      callProp("join", ", "),
      style(colorName)
    ),
  ]);

const resourcesPerTypeRows = ({ title, providerName, plans, colorName }) =>
  pipe(
    plans,
    switchCase(
      isEmpty,
      [],
      pipe(
        (plans) => ({ providerName, plans }),
        planToResourcesPerType,
        map(resourcesPerTypeRow({ colorName })),
        prepend([wideRow(style([colorName, "bold"])(title))])
      )
    )
  );

export const displayPlanSummary = pipe(
  filterOut(get("error")),
  map(
    pipe(
      tap(({ providerName, resultCreate, resultDestroy }) => {
        assert(providerName);
        assert(resultCreate);
        assert(resultDestroy);
      }),
      all({
        rows: ({ providerName, resultCreate, resultDestroy }) => [
          wideRow(yellow(`Plan summary for provider ${providerName}`)),
          ...resourcesPerTypeRows({
            providerName,
            plans: resultCreate,
            title: "DEPLOY RESOURCES",
            colorName: "greenBright",
          }),
          ...resourcesPerTypeRows({
            providerName,
            plans: resultDestroy,
            title: "DESTROY RESOURCES",
            colorName: "redBright",
          }),
        ],
        colWidths: ({ resultCreate, resultDestroy }) =>
          pipe(
            [...resultCreate, ...resultDestroy],
            pluck("resource"),
            summaryColWidths
          ),
        wordWrap: () => true,
      }),
      printTable
    )
  )
);

export const displayPlanDestroySummary = forEach(
  pipe(
    tap(({ providerName }) => {
      assert(providerName);
    }),
    all({
      rows: ({ providerName, error, plans }) => [
        ...errorRows({ error }),
        ...resourcesPerTypeRows({
          providerName,
          plans,
          title: `Destroy summary for provider ${providerName}`,
          colorName: "redBright",
        }),
      ],
      colWidths: pipe(get("plans"), pluck("resource"), summaryColWidths),
      wordWrap: () => true,
    }),
    printTable
  )
);

const groupByType = (init = {}) =>
  pipe(
    filter(get("resource")),
    reduce(
      (acc, item) =>
        pipe(
          () => displayType(item.resource),
          switchCase(
            (fullType) => pipe(acc, get([fullType])),
            (fullType) => ({
              ...acc,
              [fullType]: [item, ...acc[fullType]],
            }),
            (fullType) => ({ ...acc, [fullType]: [item] })
          )
        )(),
      init
    )
  );

export const displayPlan = tap.if(
  hasPlan,
  pipe(
    tap((plan) => {
      assert(Array.isArray(plan.destroy, "Array.isArray(plan.destroy"));
      assert(plan.providerName);
    }),
    ({ newOrUpdate, destroy, providerName }) =>
      pipe(
        newOrUpdate,
        groupByType({}),
        (result) => groupByType(result)(destroy),
        Object.entries,
        forEach(([fullType, resources]) =>
          pipe(
            resources,
            map(planItemRow),
            (rows) => ({
              rows: [
                [yellow(`${size(resources)} ${fullType} from ${providerName}`)],
                ...rows,
              ],
              colWidths: [getColumnSize() - 2],
            }),
            printTable,
            tap(() => {
              console.log("\n");
            })
          )
        )
      )
  )
);

const tablePerTypeDefinitions = [
  {
    type: "ServiceAccount",
    fields: [
      pipe(
        all({
          name: get("data.email"),
          managedByUs: displayManagedByUs,
          live: get("live"),
        }),
        stringify
      ),
    ],
  },
];

const MaxLine = 400;

const stringifyLimit = tryCatch(
  pipe(
    stringify,
    callProp("split", "\n"),
    when(
      gt(size, MaxLine),
      pipe(callProp("slice", 0, MaxLine), append("[TRUNCATED]"))
    ),
    callProp("join", "\n")
  ),
  (error, toFormat) =>
    pipe(
      tap((params) => {
        assert(error);
        assert(toFormat);
      }),
      () => "ERROR"
    )()
);

const tablePerTypeDefault = {
  fields: [
    pipe(
      all({
        name: get("displayName"),
        managedByUs: displayManagedByUs,
        live: ({ displayResource, live }) =>
          displayResource?.({ live }) ?? live,
      }),
      stringifyLimit
    ),
  ],
};

const liveItemRow = ({ tableDefinitions }) =>
  switchCase(
    get("error"),
    pipe(stringifyLimit, red, (content) => [content]),
    (resource) => tableDefinitions.fields.map(applyTo(resource))
  );

const addSymbol = ({ symbol, color }) =>
  pipe(
    get("value", ""),
    callProp("split", "\n"),
    map(prepend(`${symbol} `)),
    callProp("join", "\n"),
    style(color)
  );

const contentFromChange = pipe(
  switchCase(
    get("added"),
    addSymbol({ symbol: "+", color: "bold" }),
    get("removed"),
    addSymbol({ symbol: "-", color: "red" }),
    addSymbol({ symbol: " ", color: "green" })
  )
);

const jsonDiffRow = pipe(map(contentFromChange), callProp("join", ""), wideRow);

const updateRows = ({ diff, resource, id, action }) => [
  wideRow(green(`${action}: name: ${resource.displayName}, id: ${id}`)),
  ...pipe(
    diff,
    tap(() => {
      assert(diff.liveDiff);
    }),
    switchCase(
      get("updateNeedDestroy"),
      () => [wideRow(red("REQUIRES DESTROYING AND CREATING"))],
      get("updateNeedRestart"),
      () => [wideRow(yellow("REQUIRES STOPPING AND STARTING"))],
      []
    )
  ),
  ...pipe(
    diff,
    switchCase(
      get("hasDataDiff"),
      ({ jsonDiff }) => [jsonDiffRow(jsonDiff)],
      []
    )
  ),
  ...pipe(
    diff,
    switchCase(
      get("hasTagsDiff"),
      ({ tags }) => [
        wideRow(yellow("UPDATE TAGS")),
        jsonDiffRow(tags.diffTags),
      ],
      []
    )
  ),
];

const headerRow =
  ({ color }) =>
  ({ action, resource }) =>
    wideRow(style(color)(`${action}: ${resource.displayName}`));

const contentRow = ({ color, field }) =>
  pipe(get(field), stringifyLimit, style(color), wideRow);

const planItemRows = switchCase(
  eq(get("action"), "UPDATE"),
  updateRows,
  eq(get("action"), "CREATE"),
  all([
    headerRow({ color: "green" }),
    contentRow({ color: "green", field: "target" }),
  ]),
  eq(get("action"), "DESTROY"),
  all([
    headerRow({ color: "red" }),
    contentRow({ color: "red", field: "live" }),
  ]),
  eq(get("action"), "WAIT_CREATION"),
  all([headerRow({ color: "green" })]),
  pipe(
    (resource) =>
      `not a valid action in resource ${JSON.stringify(resource, null, 4)}`,
    Error,
    (error) => Promise.reject(error)
  )
);

const displayError = switchCase(get("stack"), identity, stringify);

const planItemRow = switchCase(
  get("error"),
  pipe(get("error"), displayError, red, (content) => [content]),
  pipe(
    all({
      rows: planItemRows,
      columnsWidth: () => Math.floor((getColumnSize() - 8) / 2),
    }),
    ({ rows, columnsWidth }) =>
      drawTable({ colWidths: [columnsWidth, columnsWidth] })(rows),
    (content) => [content]
  )
);

const tableDefinitions =
  pipe(tablePerTypeDefinitions, find(eq(get("type"), undefined))) ??
  tablePerTypeDefault;

const displayTablePerType = ({
  providerName,
  resourcesByType: { groupType, resources = [], error },
}) =>
  pipe(
    resources,
    tap(() => {
      assert(providerName);
      assert(groupType);
    }),
    unless(
      and(
        isEmpty,
        not(() => error)
      ),
      pipe(
        switchCase(
          () => error,
          () => [[red(stringify(util.inspect(error)))]],
          pipe(
            filterOut((resource) => resource.hideResource?.()),
            map(liveItemRow({ tableDefinitions }))
          )
        ),
        (rows) => ({
          rows: [
            [yellow(`${resources.length} ${groupType} from ${providerName}`)],
            ...rows,
          ],
          colWidths: [getColumnSize() - 4],
        }),
        printTable,
        tap(() => {
          console.log("\n");
        })
      )
    )
  );

export const displayLive = ({ providerName, error, resources = [] }) =>
  pipe(
    tap(() => {
      assert(providerName);
    }),
    () => resources,
    forEach((resourcesByType) =>
      displayTablePerType({ providerName, resourcesByType })
    )
  )();
