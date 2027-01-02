// Reads the price lists of AWS, which are public: no account is needed.
// https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/using-the-aws-price-list-bulk-api.html
import assert from "node:assert/strict";
import { retryCall } from "@grucloud/core/Retry.js";
import {
  all,
  and,
  applyTo,
  evolve,
  callProp,
  eq,
  filter,
  find,
  flatten,
  excludes,
  forEach,
  get,
  lte,
  isNotEmpty,
  trim,
  switchCase,
  includes,
  isIn,
  map,
  or,
  pick,
  pipe,
  range,
  replace,
  slice,
  split,
  startsWith,
  tap,
  toLowerCase,
  matchAll,
  not,
  values,
} from "riocuru";

const OFFERS = "https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws";

// The price list of EC2 has 300 MB: it is read in parts at the same time, and never kept whole.
const PART_BYTES = 4_000_000;
const CONNECTIONS = 8;

// A connection can stay open without giving anything.
const TIMEOUT = 120e3;

// The parts overlap: a line cut at the end of a part is whole in this part or in the next one.
const LINE_BYTES = 10_000;

// The price lists of a service, such as EC2/EC2PriceLists.js: [{ offer, region, columns, words, rules: [{ usage, operation, toPath }] }]
// offer: a price list of AWS, words: what its lines to keep contain, to skip the other ones quickly
// columns: the other ones that toPath needs, { root: "rootvolume" }, in lower case
// A line whose usage and operation match a rule gives the price at toPath in the prices of the service.

const ANY = /^/;

const valueIn = (table) => (key) => pipe(table, get([key]));

const contains = (pattern) => (text) => pattern.test(text);

// The names of the columns do not have the same case in every price list.
const COLUMNS = {
  term: "termtype",
  unit: "unit",
  price: "priceperunit",
  currency: "currency",
  usage: "usagetype",
  operation: "operation",
};

// A cell is between quotes, or empty.
const toCells = pipe(
  matchAll(/(?<=^|,)(?:"((?:[^"]|"")*)"|([^,"]*))(?=,|$)/g),
  map(([, quoted, bare]) => quoted ?? bare)
);

const assertColumns = (indexes) =>
  assert(
    pipe(indexes, values, excludes(-1)),
    `a column is missing: ${JSON.stringify(indexes)}`
  );

const toIndexes = (columns) => (header) =>
  pipe(
    { ...COLUMNS, ...columns },
    map((name) => header.indexOf(name)),
    tap(assertColumns)
  );

const readHeader = (columns) =>
  pipe(find(startsWith('"SKU"')), toLowerCase, toCells, toIndexes(columns));

// "USE1-KMS-Keys", "us-east-1-KMS-Keys" or "EU-KMS-Keys" => "KMS-Keys"
const withoutRegion = replace(
  /^(?:EU|[A-Z]{3,4}\d|[a-z]{2}(?:-[a-z]+)+-\d)-/,
  ""
);

const toLine = (indexes) =>
  pipe(
    toCells,
    (cells) => pipe(indexes, map(valueIn(cells))),
    evolve({
      usage: withoutRegion,
    })
  );

const parsePrice = pipe(
  trim,
  tap((text) => assert(isNotEmpty(text), "missing price")),
  Number,
  tap((price) =>
    assert(pipe(price, and(Number.isFinite, lte(0))), "invalid price")
  )
);

const isOfRule = (line) =>
  and(
    ({ usage }) => usage.test(line.usage),
    ({ operation = ANY }) => operation.test(line.operation)
  );

const addPath = (rules) => (line) =>
  pipe(
    rules,
    find(isOfRule(line)),
    get("toPath", () => () => undefined),
    applyTo(line),
    (path) => ({ ...line, path })
  );

const UNITS = {
  second: ["seconds"],
  hour: [
    "Hrs",
    "Hourly",
    "hours",
    "Hours",
    "ACU-Hr",
    "NCU-hr",
    "vCPU-hour",
    "OCU-hours",
    "hour",
    "Hour",
    "Hours",
    "DPU-Hour",
    "Accelerator-Hours",
    "GB-Hours",
    "ReadCapacityUnit-Hrs",
    "WriteCapacityUnit-Hrs",
    "ShardHour",
    "Internet Monitor - Monitored Resource",
    "ConsumerShardHour",
    "StreamHr",
    "ReadCapacityUnit-Hours",
    "WriteCapacityUnit-Hours",
  ],
  month: [
    "GB-Mo",
    "GB-month",
    "GB-Month",
    "Month",
    "IOPS-Mo",
    "MiBps-Mo",
    "Mo",
    "CertificateAuthorities",
    "pipelines",
    "Secrets",
    "Keys",
    "Count",
    "HostedZone",
    "CloudMapResource",
    "Alarms",
    "Dashboards",
    "Runs",
    "User",
    "ReachabilityAnalyses",
    "Bundles",
    "Reserved Slots",
    "Months",
    "Application",
  ],
};

const assertUnit = ({ path: [period, ...names], unit }) =>
  assert(
    pipe(unit, isIn(valueIn(UNITS)(period))),
    `${names.join(" ")} is in ${unit}, not by ${period}`
  );

// The lines of a price list => [{ path: ["hour", "NatGateway"], price: 0.045 }]
export const toPrices =
  ({ rules, columns }) =>
  (lines) =>
    pipe(
      lines,
      filter(includes('"OnDemand"')),
      map(toLine(pipe(lines, readHeader(columns)))),
      filter(and(eq(get("term"), "OnDemand"), eq(get("currency"), "USD"))),
      map(addPath(rules)),
      filter(get("path")),
      tap(forEach(assertUnit)),
      map(evolve({ price: parsePrice })),
      map(pick(["path", "price"]))
    );

const assertOk = ({ ok, status, url }) =>
  assert(ok, new Error(`${url}: ${status}`, { cause: status }));

// The answers for a price list which does not exist, in an unknown region for instance
const isMissing = pipe(get("error.cause"), isIn([403, 404]));

// A download has many requests: one which fails is sent again.
const retry = ({ name, fn }) =>
  retryCall({
    name,
    fn,
    shouldRetryOnException: not(isMissing),
    config: { retryCount: 20, retryDelay: 10e3 },
  });

const readSize = (url) =>
  retry({
    name: url,
    fn: pipe(
      () =>
        fetch(url, { method: "HEAD", signal: AbortSignal.timeout(TIMEOUT) }),
      tap(assertOk),
      get("headers"),
      callProp("get", "content-length"),
      Number
    ),
  });

const endByte = (part) => (part + 1) * PART_BYTES + LINE_BYTES;
const toRange = (part) => `bytes=${part * PART_BYTES}-${endByte(part)}`;

// latin1: a part can start in the middle of a character, and the prices are in ASCII.
const readPart = (url) => (part) =>
  retry({
    name: `${url} ${part}`,
    fn: pipe(
      () =>
        fetch(url, {
          headers: { Range: toRange(part) },
          signal: AbortSignal.timeout(TIMEOUT),
        }),
      tap(assertOk),
      callProp("arrayBuffer"),
      (bytes) => Buffer.from(bytes).toString("latin1")
    ),
  });

const isKept = (words) =>
  or(startsWith('"SKU"'), and(includes('"OnDemand"'), contains(words)));

// The overlap supplies cut records. A range reaching EOF has a complete last
// record even if the CSV has no trailing newline.
const readChunk =
  ({ url, words, size }) =>
  (part) =>
    pipe(
      part,
      readPart(url),
      split("\n"),
      slice(1, pipe(part, endByte, switchCase(lte(size - 1), undefined, -1))),
      filter(isKept(words))
    );

const readLines = ({ url, words }) =>
  pipe(url, readSize, (size) =>
    pipe(
      size,
      (bytes) => Math.ceil(bytes / PART_BYTES),
      range(0),
      map.pool(CONNECTIONS, readChunk({ url, words, size })),
      flatten
    )
  );

// The prices of a price list. Those of the lines which are in two parts are there twice.
export const readPrices = ({ region }) =>
  pipe(
    all({
      url: ({ offer }) => `${OFFERS}/${offer}/current/${region}/index.csv`,
      words: get("words"),
      rules: get("rules"),
      columns: get("columns"),
    }),
    all({ lines: readLines, rules: get("rules"), columns: get("columns") }),
    ({ lines, rules, columns }) => toPrices({ rules, columns })(lines)
  );
