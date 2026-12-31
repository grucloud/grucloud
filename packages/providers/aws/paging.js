import {
  and,
  eq,
  filter,
  find,
  flatten,
  get,
  map,
  not,
  pipe,
  pluck,
  switchCase,
} from "riocuru";

// Where AWS gives the token of the next page, and where it wants it back. The first one found is
// used: NextMarker is before Marker, which some services also send back as they received it.
// pnpm run test:schemas checks them with the schemas.
export const PAGING = [
  ["NextToken", "NextToken"],
  ["nextToken", "nextToken"],
  ["NextMarker", "Marker"],
  ["nextMarker", "marker"],
  ["NextPageToken", "PageToken"],
  ["nextPageToken", "pageToken"],
  ["PageToken", "PageToken"],
  ["position", "position"],
  ["LastEvaluatedTableName", "ExclusiveStartTableName"],
  ["CachePolicyList.NextMarker", "Marker"],
  ["CloudFrontOriginAccessIdentityList.NextMarker", "Marker"],
  ["ContinuousDeploymentPolicyList.NextMarker", "Marker"],
  ["DistributionList.NextMarker", "Marker"],
  ["FunctionList.NextMarker", "Marker"],
  ["KeyGroupList.NextMarker", "Marker"],
  ["OriginAccessControlList.NextMarker", "Marker"],
  ["OriginRequestPolicyList.NextMarker", "Marker"],
  ["PublicKeyList.NextMarker", "Marker"],
  ["ResponseHeadersPolicyList.NextMarker", "Marker"],
  ["Marker", "Marker"],
];

const readToken =
  (page) =>
  ([output, input]) => ({ input, token: pipe(page, get(output)) });

// Some services send back the token that they received
const isNew = ({ sent = {} }) =>
  and(
    get("token"),
    not(({ token, input }) => eq(token, sent[input])())
  );

// { Marker: "abc" }, or undefined on the last page
const findNext = ({ paging = PAGING, sent }) =>
  pipe(
    (page) => pipe(paging, map(readToken(page))),
    find(get("token")),
    switchCase(
      isNew({ sent }),
      ({ token, input }) => ({ [input]: token }),
      undefined
    )
  );

// All the pages: calls list with the token of the previous page until there is none.
// paging: for the operations which use other names than PAGING, [] to only read the first page.
// sent: the token of the page to read, none for the first one.
export const readPages = (request) =>
  pipe(
    request,
    ({ list, sent = {} }) => list(sent),
    (page) =>
      pipe(
        page,
        findNext(request),
        switchCase(
          Boolean,
          pipe((sent) => ({ ...request, sent }), readPages),
          () => []
        ),
        (pages) => [page, ...pages]
      )
  );

// A function which gives the items of all the pages, for the resources with their own getList:
// listAll({ list: endpoint().listRules, getParam: "Rules" })
export const listAll = ({ list, getParam, paging }) =>
  pipe(
    (params) => ({
      paging,
      list: pipe((token) => ({ ...params, ...token }), list),
    }),
    readPages,
    pluck(getParam),
    filter(Boolean),
    flatten
  );
