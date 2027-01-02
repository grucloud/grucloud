import assert from "assert";
import util from "node:util";
import { drawTable } from "@grucloud/cli-table";
import { stringify } from "./json2yaml.js";
import {
  all,
  and,
  append,
  applyTo,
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
  some,
  sum,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  reject,
  join,
  slice,
  split,
  isNotEmpty,
  uniq,
} from "riocuru";
import createLogger from "../logger.js";
import { planToResourcesPerType } from "../Common.js";
import { toCosts } from "../cost.js";
import { displayType } from "../ProviderCommon.js";
const style = (format) => (value) => util.styleText(format, String(value));
const red = style("red");
const green = style("green");
const yellow = style("yellow");

const logger = createLogger({ prefix: "Display" });

const hasPlan = or(
  pipe(get("newOrUpdate"), isNotEmpty),
  pipe(get("destroy"), isNotEmpty)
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

const spanRow = (colSpan) => (content) => [{ colSpan, content }];

// A row whose only cell spans the two columns
const wideRow = spanRow(2);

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
    join("\n"),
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
      join(", "),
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

const formatMonthly = (monthly) => `$${monthly.toFixed(2)}/month`;

// Often less than one cent
const formatMinimum = switchCase(
  eq(0),
  "$0.00",
  gt(0.0001),
  "<$0.0001",
  (minimum) => `$${minimum.toFixed(4)}`
);

const missingItems = pipe(
  get("missing"),
  switchCase(isEmpty, "", (names) => `, ${names.join(" and ")} not included`)
);

const typeAndName = (resource) =>
  `${displayType(resource)} ${resource.displayName}`;

const paidName = (paid) =>
  `${typeAndName(paid.resource)}${missingItems(paid)}`;

// $12345.67/month
const MONTHLY_COLUMN = {
  title: "Cost",
  width: 18,
  toCell: pipe(get("monthly"), formatMonthly),
};

// $1234.5678
const MINIMUM_COLUMN = {
  title: "Minimum",
  width: 12,
  toCell: pipe(get("minimum"), formatMinimum),
};

const priceCells = (columns) => (prices) =>
  pipe(
    columns,
    map(({ toCell }) => toCell(prices))
  );

const resourcesRows = ({ title, toName, resources, toRow }) =>
  pipe(
    resources,
    map(toName),
    uniq,
    switchCase(isEmpty, [], (names) => [
      toRow(`${title}: ${names.join(", ")}`),
    ])
  );

const totalTitle = switchCase(
  or(
    pipe(get("unknown"), isNotEmpty),
    pipe(get("paid"), some(pipe(get("missing"), isNotEmpty)))
  ),
  "TOTAL of the known prices",
  "TOTAL"
);

// A single price needs no header
const headerRows = switchCase(
  pipe(size, lt(1)),
  pipe(pluck("title"), prepend(["Resource"]), (header) => [header]),
  []
);

const NOT_INCLUDED =
  "Without the traffic, the requests, the free tier and the taxes";

const costRows = ({
  title,
  columns,
  notes,
  toRow = spanRow(columns.length + 1),
  toCells = priceCells(columns),
}) =>
  ({ paid, free, unknown, total, minimum }) => [
    toRow(yellow(title)),
    ...resourcesRows({
      title: "Free",
      toName: displayType,
      resources: free,
      toRow,
    }),
    ...headerRows(columns),
    ...pipe(
      paid,
      map((resource) => [paidName(resource), ...toCells(resource)])
    ),
    [totalTitle({ paid, unknown }), ...toCells({ monthly: total, minimum })],
    ...pipe(notes, map(toRow)),
    ...resourcesRows({
      title: "Unknown price",
      toName: typeAndName,
      resources: unknown,
      toRow,
    }),
  ];

// The name takes what the prices and the borders leave.
const costColWidths = pipe(pluck("width"), (widths) => [
  Math.max(16, getColumnSize() - sum(widths) - size(widths) - 2),
  ...widths,
]);

const hasCost = pipe(
  toCosts,
  or(pipe(get("paid"), isNotEmpty), pipe(get("free"), isNotEmpty))
);

// resources: [{ resource, cost }]
const displayCost = ({ resources, ...table }) =>
  pipe(
    resources,
    toCosts,
    all({
      rows: costRows(table),
      colWidths: () => costColWidths(table.columns),
      wordWrap: () => true,
    }),
    printTable
  );

export const displayPlanCost = pipe(
  filterOut(get("error")),
  map(({ providerName, resultCreate }) => ({
    title: `Cost of the resources to deploy for provider ${providerName}`,
    columns: [MONTHLY_COLUMN],
    notes: [NOT_INCLUDED],
    resources: pipe(resultCreate, filter(eq(get("action"), "CREATE"))),
  })),
  // Nothing for the providers whose resources have no cost
  filter(pipe(get("resources"), hasCost)),
  forEach(displayCost)
);

export const displayPrices = forEach(({ providerName, resources }) =>
  displayCost({
    title: `Cost of all the resources for provider ${providerName}`,
    columns: [MONTHLY_COLUMN, MINIMUM_COLUMN],
    notes: [
      NOT_INCLUDED,
      "Minimum: what is billed when the resources are destroyed as soon as they are created",
    ],
    resources,
  })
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
    split("\n"),
    when(
      gt(size, MaxLine),
      pipe(slice(0, MaxLine), append("[TRUNCATED]"))
    ),
    join("\n")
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
    split("\n"),
    map(prepend(`${symbol} `)),
    join("\n"),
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

const jsonDiffRow = pipe(map(contentFromChange), join(""), wideRow);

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
    reject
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
