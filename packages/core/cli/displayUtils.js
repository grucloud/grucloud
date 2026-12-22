import assert from "assert";
import util from "node:util";
import Table from "cli-table3";
import colors from "colors/safe.js";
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
  keys,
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
  when,
} from "riocuru";
import createLogger from "../logger.js";
import { planToResourcesPerType } from "../Common.js";
import { displayType } from "../ProviderCommon.js";
const logger = createLogger({ prefix: "Display" });

const hasPlan = or(
  pipe(get("newOrUpdate"), not(isEmpty)),
  pipe(get("destroy"), not(isEmpty))
);

const displayManagedByUs = switchCase(
  get("managedByUs"),
  pipe(() => "Yes", colors.green),
  pipe(() => "NO", colors.red)
);

const getColumnSize = () => process.stdout.columns ?? 140;

// A table, cli-table3, is an array: push needs its receiver.
const pushRow = (table) => (row) => table.push(row);

export const displayListSummary = pipe(
  tap((input) => {
    console.log("List Summary:");
    assert(input);
  }),
  map(({ providerName, error, results }) =>
    pipe(
      tap(() => {
        assert(providerName);
        console.log(`Provider: ${providerName}`);
      }),
      () =>
        new Table({
          colWidths: tableSummaryDefs.colWidths({
            columns: getColumnSize(),
            results,
          }),
          style: { head: [], border: [] },
        }),
      (table) =>
        pipe(
          tap(() => {
            table.push([
              {
                colSpan: 2,
                content: colors.yellow(`${providerName}`),
              },
            ]);
          }),
          tap.if(
            () => error,
            () =>
              table.push([
                {
                  colSpan: 2,
                  content: colors.red(error),
                },
              ])
          ),
          () => results,
          filterOut(get("error")),
          forEach(({ groupType, resources }) =>
            pipe(
              tap(() => {
                assert(groupType);
                assert(
                  Array.isArray(resources),
                  `no resources for type ${groupType}`
                );
              }),
              () => resources,
              filterOut((resource) => resource.hideResource?.()),
              pluck("displayName"),
              callProp("join", "\n"),
              tap.if(not(isEmpty), (content) =>
                table.push([
                  {
                    content: groupType,
                  },
                  { content },
                ])
              )
            )()
          ),
          tap(() => {
            //logger.debug("display table summary");
            console.log(table.toString());
            //logger.debug("display table summary done");
          })
        )()
    )()
  )
);

const displayResourcePerType = ({
  table,
  title,
  providerName,
  plans,
  colorName,
}) =>
  pipe(
    plans,
    tap.if(
      not(isEmpty),
      pipe(
        tap(
          pipe(
            () => [
              {
                colSpan: 2,
                content: colors[colorName]["bold"](title),
              },
            ],
            pushRow(table)
          )
        ),
        () => ({
          providerName,
          plans,
        }),
        planToResourcesPerType,
        map((resourcesPerType) =>
          pipe(
            () => [
              {
                content: `${colors[colorName]["bold"](
                  displayType(resourcesPerType)
                )}`,
              },
              {
                content: pipe(
                  resourcesPerType,
                  get("resources"),
                  pluck("displayName"),
                  callProp("join", ", "),
                  (names) => colors[colorName](names)
                ),
              },
            ],
            pushRow(table)
          )()
        )
      )
    )
  );

export const displayPlanSummary = pipe(
  filterOut(get("error")),
  map(({ providerName, resultCreate, resultDestroy }) =>
    pipe(
      tap(() => {
        assert(providerName);
        assert(resultCreate);
        assert(resultDestroy);
      }),
      () =>
        new Table({
          colWidths: tableSummaryDefs.colWidths({
            columns: getColumnSize(),
            results: pipe(
              [...resultCreate, ...resultDestroy],
              pluck("resource")
            ),
          }),
          wordWrap: true,
          style: { head: [], border: [] },
        }),
      tap((table) =>
        pipe(
          providerName,
          prepend("Plan summary for provider "),
          colors.yellow,
          (content) => [{ colSpan: 2, content }],
          pushRow(table)
        )
      ),
      tap(
        pipe(
          (table) => ({
            table,
            providerName,
            plans: resultCreate,
            title: "DEPLOY RESOURCES",
            colorName: "brightGreen",
          }),
          displayResourcePerType
        )
      ),
      tap(
        pipe(
          (table) => ({
            table,
            providerName,
            plans: resultDestroy,
            title: "DESTROY RESOURCES",
            colorName: "brightRed",
          }),
          displayResourcePerType
        )
      ),
      tap((table) => {
        console.log(table.toString());
      })
    )()
  )
);

export const displayPlanDestroySummary = forEach(
  ({ providerName, error, plans }) =>
    pipe(
      tap(() => {
        assert(providerName);
      }),
      () =>
        new Table({
          colWidths: tableSummaryDefs.colWidths({
            columns: getColumnSize(),
            results: pipe(plans, pluck("resource")),
          }),
          wordWrap: true,
          style: { head: [], border: [] },
        }),
      tap.if(
        () => error,
        (table) =>
          pipe(
            error,
            colors.red,
            (content) => [{ colSpan: 2, content }],
            pushRow(table)
          )
      ),
      tap.if(
        not(() => isEmpty(plans)),
        (table) =>
          displayResourcePerType({
            table,
            providerName,
            plans: plans,
            title: `Destroy summary for provider ${providerName}`,
            colorName: "brightRed",
          })
      ),
      tap((table) => {
        console.log(table.toString());
      })
    )()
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

const maxGroupTypeLength = pipe(
  pluck("groupType"),
  reduce((max, item) => Math.max(max, size(item)), 0)
);

const tableSummaryDefs = {
  columns: ["Type", "Resources"],
  colWidths: ({ columns, results }) =>
    pipe(
      results,
      maxGroupTypeLength,
      (length) => length + 2,
      (typeLength) => [typeLength, columns - typeLength - 6]
    ),
  fields: [
    //
    pipe(get("resource"), displayType),
    get("resource.name"),
  ],
};

export const displayPlan = tap.if(
  hasPlan,
  pipe(
    tap((plan) => {
      assert(Array.isArray(plan.destroy, "Array.isArray(plan.destroy"));
      assert(plan.providerName);
    }),
    (plan) =>
      pipe(
        () => plan.newOrUpdate,
        groupByType({}),
        (result) => groupByType(result)(plan.destroy),
        (result) =>
          pipe(
            result,
            keys,
            forEach((fullType) =>
              pipe(
                result,
                get([fullType]),
                all({
                  resources: identity,
                  table: () =>
                    new Table({
                      colWidths: [getColumnSize() - 2],
                      style: {
                        head: [],
                        border: [],
                      },
                    }),
                }),
                tap(({ resources, table }) => {
                  table.push([
                    {
                      content: colors.yellow(
                        `${size(resources)} ${fullType} from ${
                          plan.providerName
                        }`
                      ),
                    },
                  ]);

                  pipe(
                    resources,
                    forEach((resource) => displayPlanItem({ table, resource }))
                  );

                  console.log(table.toString());
                  console.log("\n");
                })
              )
            )
          )
      )()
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

const displayLiveItem =
  ({ table, tableDefinitions }) =>
  (resource) => {
    assert(resource);
    assert(tableDefinitions);
    switchCase(
      () => resource.hideResource?.(),
      undefined,
      () => resource.error,
      pipe(
        () => [
          {
            content: colors.red(stringifyLimit(resource)),
          },
        ],
        pushRow(table)
      ),
      pipe(() => tableDefinitions.fields.map(applyTo(resource)), pushRow(table))
    )();
  };

const addSymbol = ({ symbol, color }) =>
  pipe(
    get("value", ""),
    callProp("split", "\n"),
    map(prepend(`${symbol} `)),
    callProp("join", "\n"),
    (value) => colors[color](value)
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

const displayJsonDiff = ({ tableItem }) =>
  pipe(
    map(contentFromChange),
    callProp("join", ""),
    (content) => [{ colSpan: 2, content }],
    pushRow(tableItem)
  );

const displayPlanItemUpdate =
  ({ tableItem }) =>
  ({ diff, resource, id, action }) =>
    pipe(
      tap(() => {
        assert(diff.liveDiff);
      }),
      () => diff,
      tap(
        pipe(
          () => [
            {
              colSpan: 2,
              content: colors.green(
                `${action}: name: ${resource.displayName}, id: ${id}`
              ),
            },
          ],
          pushRow(tableItem)
        )
      ),
      tap.if(get("updateNeedDestroy"), () =>
        tableItem.push([
          {
            colSpan: 2,
            content: colors.red(`REQUIRES DESTROYING AND CREATING`),
          },
        ])
      ),
      tap.if(and(get("updateNeedRestart"), not(get("updateNeedDestroy"))), () =>
        tableItem.push([
          {
            colSpan: 2,
            content: colors.yellow(`REQUIRES STOPPING AND STARTING`),
          },
        ])
      ),
      tap.if(
        get("hasDataDiff"),
        pipe(get("jsonDiff"), displayJsonDiff({ tableItem }))
      ),
      tap.if(
        get("hasTagsDiff"),
        pipe(
          tap(
            pipe(
              () => [{ colSpan: 2, content: colors.yellow(`UPDATE TAGS`) }],
              pushRow(tableItem)
            )
          ),
          get("tags.diffTags"),
          displayJsonDiff({ tableItem })
        )
      )
    )();

const itemHeader = ({ tableItem, resource, color = "green" }) =>
  pipe(
    () => [
      {
        colSpan: 2,
        content: colors[color](
          `${resource.action}: ${resource.resource.displayName}`
        ),
      },
    ],
    pushRow(tableItem)
  );

const displayPlanItemCreate =
  ({ tableItem }) =>
  (resource) =>
    pipe(
      itemHeader({ tableItem, resource }),
      () => [
        { colSpan: 2, content: colors.green(stringifyLimit(resource.target)) },
      ],
      pushRow(tableItem)
    )();

const displayPlanItemDestroy =
  ({ tableItem }) =>
  (resource) =>
    pipe(
      itemHeader({ tableItem, resource, color: "red" }),
      () => [
        { colSpan: 2, content: colors.red(stringifyLimit(resource.live)) },
      ],
      pushRow(tableItem)
    )();

const displayPlanItemWaitAvailability =
  ({ tableItem }) =>
  (resource) =>
    pipe(itemHeader({ tableItem, resource }))();

const displayError = switchCase(get("stack"), identity, stringify);

const displayPlanItem = ({ table, resource }) =>
  pipe(
    tap(() => {
      assert(resource);
    }),
    () => Math.floor((getColumnSize() - 8) / 2),
    (columnsWidth) =>
      new Table({
        colWidths: [columnsWidth, columnsWidth],
        style: { head: [], border: [] },
      }),
    (tableItem) =>
      switchCase(
        () => resource.error,
        pipe(
          () => [{ content: colors.red(displayError(resource.error)) }],
          pushRow(table)
        ),
        pipe(
          () => resource,
          switchCase(
            eq(get("action"), "UPDATE"),
            displayPlanItemUpdate({ tableItem }),
            eq(get("action"), "CREATE"),
            displayPlanItemCreate({ tableItem }),
            eq(get("action"), "DESTROY"),
            displayPlanItemDestroy({ tableItem }),
            eq(get("action"), "WAIT_CREATION"),
            displayPlanItemWaitAvailability({ tableItem }),
            pipe(
              (resource) =>
                `not a valid action in resource ${JSON.stringify(
                  resource,
                  null,
                  4
                )}`,
              Error,
              (error) => Promise.reject(error)
            )
          ),
          () => [{ content: tableItem.toString() }],
          pushRow(table)
        )
      )()
  )();

const displayTablePerType = ({
  providerName,
  resourcesByType: { groupType, resources = [], error },
}) =>
  pipe(
    tap(() => {
      assert(providerName);
      assert(groupType);
    }),
    () => ({
      tableDefinitions:
        pipe(tablePerTypeDefinitions, find(eq(get("type"), undefined))) ??
        tablePerTypeDefault,
      table: new Table({
        colWidths: [getColumnSize() - 4],
        style: { head: [], border: [] },
      }),
    }),
    tap.if(
      or(
        not(() => isEmpty(resources)),
        () => error
      ),
      ({ table, tableDefinitions }) =>
        pipe(
          () => [
            {
              content: colors.yellow(
                `${resources.length} ${groupType} from ${providerName}`
              ),
            },
          ],
          pushRow(table),
          switchCase(
            () => error,
            pipe(
              () => [
                {
                  content: colors.red(stringify(util.inspect(error))),
                },
              ],
              pushRow(table)
            ),
            pipe(
              () => resources,
              forEach(displayLiveItem({ table, tableDefinitions }))
            )
          ),
          () => {
            console.log(table.toString());
            console.log("\n");
          }
        )()
    )
  )();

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
