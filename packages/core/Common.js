import assert from "assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatMap,
  flatten,
  get,
  groupBy,
  gte,
  identity,
  includes,
  isDeepEqual,
  isEmpty,
  isObject,
  isString,
  keys,
  last,
  map,
  not,
  objOf,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  reduce,
  set,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  uniq,
  unless,
  values,
  when,
} from "riocuru";
import { deepDiff } from "@grucloud/deep-object-diff";
import { diffJson } from "@grucloud/diff";
import { deepOmit } from "./utils/deepOmit.js";
import { deepPick } from "./utils/deepPick.js";
import { omitLiveOnly } from "./utils/omitLiveOnly.js";
import { deepDefaults } from "./utils/deepDefault.js";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
const logger = createLogger({ prefix: "Common" });

const configProviderDefault = {
  tag: "gc-managed-by-gru",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  managedByDescription: "Managed By GruCloud",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  stageTagKey: "gc-stage",
  nameKey: "Name",
  namespaceKey: "gc-namespace",
  stage: "dev",
  retryCount: 30,
  retryDelay: 10e3,
};

export const mapPoolSize = 20;
export const TitleDeploying = "Deploying";
export const TitleDestroying = "Destroying";
export const TitleQuery = "Querying";
export const TitleListing = "Listing";

export const HookType = {
  ON_DEPLOYED: "onDeployed",
  ON_DESTROYED: "onDestroyed",
};

const omitPathIfEmpty = (path) => (obj) =>
  pipe(
    () => obj,
    when(
      pipe(
        get(path),
        // TODO isEmpty sometimes fails with {}
        or(isEmpty, pipe(keys, isEmpty))
      ),
      omit([path])
    )
  )();

const omitIfEmpty = (paths) => (obj) =>
  pipe(
    () => paths,
    reduce((acc, path) => pipe(() => acc, omitPathIfEmpty(path))(), obj)
  )();

const jsonParsePath = (path) =>
  pipe(
    tap((params) => {
      assert(path);
    }),
    when(get(path), pipe(set(path, pipe(get(path), JSON.parse))))
  );

export const jsonParsePaths = (paths) => (obj) =>
  pipe(
    tap(() => {
      assert(paths);
    }),
    () => paths,
    reduce((acc, path) => pipe(() => acc, jsonParsePath(path))(), obj)
  )();

const isMissingIn = (list) => (item) =>
  pipe(list, not(some(isDeepEqual(item))));

// In any order
const hasSameItems = (list) =>
  and(
    () => Array.isArray(list),
    (items) => eq(size(items), size(list))(),
    not(some(isMissingIn(list)))
  );

const differenceObject =
  (exclude = {}) =>
  (target = {}) =>
    pipe(
      () => target,
      switchCase(
        Array.isArray,
        // resources.js replaces the default list: the list is complete, or left out when it is the same.
        when(hasSameItems(exclude), () => []),
        pipe(
          keys,
          reduce(
            (acc, key) =>
              pipe(
                switchCase(
                  () => exclude.hasOwnProperty(key),
                  switchCase(
                    () => isObject(exclude[key]),
                    pipe(
                      () => target[key],
                      differenceObject(exclude[key]),
                      switchCase(
                        isEmpty,
                        () => acc,
                        pipe((value) => ({ ...acc, [key]: value }))
                      )
                    ),
                    switchCase(
                      eq(exclude[key], target[key]),
                      () => acc,
                      () => ({ ...acc, [key]: target[key] })
                    )
                  ),
                  () => ({ ...acc, [key]: target[key] })
                )
              )(),
            {}
          )
        )
      )
    )();

const typeFromResources = pipe(first, get("type"));

const groupFromResources = pipe(first, get("group"));

// TODO this is specific to AWS
const replaceNameWith = ({ region, accountId }) =>
  switchCase(
    or(includes(region), includes(accountId)),
    pipe(
      callProp("replace", region, "${config.region}"),
      callProp("replace", accountId, "${config.accountId()}"),
      (resource) => "`" + resource + "`"
    ),
    (resource) => "'" + resource + "'"
  );

const replaceName = ({
  providerConfig: { region, accountId = () => undefined },
}) => replaceNameWith({ region, accountId: accountId() });

export const planToResourcesPerType = ({ providerName, plans = [] }) =>
  pipe(
    tap(() => {
      // logger.debug("planToResourcesPerType");
      assert(providerName);
    }),
    () => plans,
    pluck("resource"),
    groupBy("groupType"),
    values,
    map(
      all({
        type: typeFromResources,
        group: groupFromResources,
        provider: providerName,
        resources: identity,
      })
    )
  )();

export const httpErrorToJSON = (error = {}) =>
  pipe(
    error,
    get("response.data.message"),
    when(isEmpty, () => pipe(error, get("response.data.Message"))),
    when(isEmpty, () => pipe(error, get("message"))),
    (message) =>
      Object.assign(new Error(message), {
        isHttpError: error.isHttpError,
        name: error.name,
        config: pipe(error, get("config"), pick(["url", "method", "baseURL"])),
        code: error.code,
        response: {
          status: error.response?.status,
          data: error.response?.data,
        },
      })
  );

const safeJsonParse = when(
  isString,
  tryCatch(JSON.parse, (error, result) => result)
);

const httpErrorGetters = pipe(
  ["error.message", "error_description", "message", "error"],
  map((path) => get(path))
);

const extractHttpErrorDetail = pipe(
  get("response.data"),
  safeJsonParse,
  all(httpErrorGetters),
  find(and(isString, not(isEmpty))),
  when(isEmpty, "")
);

const formatHttpErrorMessage = pipe(
  all({
    status: get("response.status"),
    detail: extractHttpErrorDetail,
    message: get("message", ""),
  }),
  switchCase(
    get("status"),
    ({ status, detail, message }) =>
      pipe(
        detail,
        when(isEmpty, () => message),
        prepend(`${status} `)
      ),
    ({ message, detail }) =>
      pipe(
        detail,
        switchCase(isEmpty, () => message, prepend(`${message} `))
      )
  )
);

export const convertError = ({ error, name, procedure, params }) =>
  pipe(
    tap(() => {
      assert(error, "error");
    }),
    () => error,
    switchCase(
      get("config"),
      all({
        Command: name,
        Message: formatHttpErrorMessage,
        Status: get("response.status"),
        Code: get("code"),
        Output: pipe(get("response.data"), safeJsonParse),
        Input: all({
          url: ({ config: { baseURL = "", url, method } }) =>
            `${method} ${baseURL}${url}`,
          data: pipe(get("config.data"), safeJsonParse),
        }),
      }),
      get("requestId"),
      all({
        Command: name,
        name: get("name"),
        code: get("code"),
        statusCode: get("statusCode"),
        procedure,
        params,
        message: get("message"),
        region: get("region"),
        requestId: get("requestId"),
        retryable: get("retryable"),
        retryDelay: get("retryDelay"),
        time: get("time"),
      }),
      get("stack"),
      all({
        Command: name,
        name: get("name"),
        code: get("code"),
        message: get("message"),
        stack: get("stack"),
      }),
      identity
    )
  )();

export const getByNameCore =
  ({ findName, getList, deep = true }) =>
  ({ name, resources, lives, config = {} }) =>
    pipe(
      tap(() => {
        //logger.info(`getByNameCore ${name}`);
        assert(name, "name");
        assert(findName, "findName");
        assert(getList, "getList");
      }),
      () => ({ deep, lives, config, resources }),
      getList,
      tap((items) => {
        assert(Array.isArray(items));
        //logger.debug(`getByNameCore ${name}: #${size(items)}`);
      }),
      find(
        pipe(
          findName({ lives, config }),
          switchCase(
            isString,
            pipe(eq(callProp("toLowerCase"), name.toLowerCase())),
            (currentName) => isDeepEqual(name)(currentName)
          )
        )
      ), //TODO check on meta
      tap((instance) => {
        logger.debug(`getByNameCore ${name}: ${upOrDown(instance)}`);
        //logger.debug(`getByNameCore ${name}: ${tos({ instance })}`);
      })
    )();

const upOrDown = switchCase(identity, "UP", "DOWN");

const downOrNot = switchCase(identity, "DOWN", "NOT DOWN");

// Resolves to the instance when it is up, undefined otherwise.
export const isUpByIdCore = ({ isInstanceUp, getById }) =>
  pipe(
    tap(({ id, live }) => {
      assert(
        or(
          () => id,
          () => live
        )(),
        "isUpByIdCore id"
      );
      assert(getById, "isUpByIdCore getById");
    }),
    all({
      type: get("type"),
      name: get("name"),
      id: get("id"),
      live: get("live"),
      deep: false,
    }),
    getById,
    unless(and(identity, isInstanceUp ?? (() => true)), undefined)
  );

export const isDownByIdCore =
  ({ type, name, isInstanceDown, getById, getList, findId }) =>
  ({ id, live }) =>
    pipe(
      tap(() => {
        logger.debug(`isDownById ${id}`);
        assert(
          or(
            () => id,
            () => live
          )(),
          "isDownByIdCore id"
        );
        assert(getById, "isDownByIdCore getById");
      }),
      () => ({ type, name, id, getList, findId, deep: false, live }),
      getById,
      switchCase(identity, isInstanceDown ?? (() => false), true),
      tap((down) => {
        logger.debug(
          `isDownById ${JSON.stringify({ type, name, id })} ${downOrNot(down)}`
        );
      })
    )();

export const logError = ({ prefix, error = {} }) =>
  pipe(
    () => error,
    tap.if(get("stack"), ({ stack }) => {
      logger.error(stack);
    }),
    tap.if(
      get("response"),
      pipe(
        tap.if(get("response.data"), ({ response }) => {
          logger.error(`data: ${tos(response.data)}`);
        }),
        tap.if(get("config"), ({ config: { baseURL = "", url, method } }) => {
          logger.error(`config: ${method} ${baseURL}${url}`);
        }),
        tap.if(get("message"), ({ message }) => {
          logger.error(`message: ${message}`);
        })
      )
    )
  )();

const logErrorWithPrefix = (prefix) => (error) => logError({ prefix, error });

// A tryCatch catcher: logs the error, then rejects with its JSON form.
export const rejectHttpError = ({ prefix }) =>
  pipe(tap(logErrorWithPrefix(prefix)), httpErrorToJSON, (error) =>
    Promise.reject(error)
  );

export const buildTagsObject = ({
  name,
  namespace,
  config: {
    nameKey,
    managedByKey,
    managedByValue,
    stageTagKey,
    createdByProviderKey,
    stage,
    providerName,
    projectNameKey,
    projectName,
    namespaceKey,
  },
  userTags = {},
}) =>
  pipe(
    tap(() => {
      assert(providerName);
      assert(stage);
    }),
    () => ({
      ...pipe(name, when(identity, objOf(nameKey))),
      [managedByKey]: managedByValue,
      [createdByProviderKey]: providerName,
      ...pipe(namespace, when(identity, objOf(namespaceKey))),
      [stageTagKey]: stage,
      ...pipe(projectName, when(identity, objOf(projectNameKey))),
      ...userTags,
    })
  )();

export const isOurMinionObject = ({
  tags,
  config: { stage, stageTagKey, providerName, createdByProviderKey },
}) =>
  pipe(
    () => tags,
    tap(() => {
      assert(stage);
      assert(providerName);
    }),
    and(
      eq(get(stageTagKey), stage),
      eq(get(createdByProviderKey), providerName)
    )
  )();

const removeOurTagObject = ({ tags = "tags" }) =>
  pipe(
    assign({
      [tags]: pipe(
        get(tags),
        unless(
          or(isEmpty, Array.isArray),
          pipe(
            Object.entries,
            filterOut(
              pipe(
                first,
                or(
                  callProp("startsWith", "gc-"),
                  callProp("startsWith", "aws:"),
                  eq("Name")
                )
              )
            ),
            Object.fromEntries
          )
        )
      ),
    }),
    omitIfEmpty([tags])
  );

const removeOurTags = pipe(
  removeOurTagObject({ tags: "tags" }),
  removeOurTagObject({ tags: "Tags" })
);

const assignHasDiff = pipe(
  assign({
    hasTagsDiff: gte(pipe(get("tags.diffTags"), size), 2),
    hasDataDiff: and(
      gte(pipe(get("jsonDiff"), size), 2),
      or(
        pipe(get("liveDiff.needUpdate")),
        pipe(get("liveDiff.added"), not(isEmpty)),
        pipe(get("liveDiff.updated"), not(isEmpty)),
        pipe(get("liveDiff.deleted"), not(isEmpty))
      )
    ),
  }),
  assign({
    hasDiff: or(get("hasTagsDiff"), get("hasDataDiff")),
  })
);

// Only the user writes them: removing one of their keys is an update
const userKeysDefault = ["Tags", "tags", "labels"];

// The properties that live only has are ignored, see omitLiveOnly
export const compare = ({
  userKeys = [],
  filterAll = () => identity,
  filterTarget = () => identity,
  filterTargetDefault = identity,
  filterLive = () => identity,
  filterLiveDefault = identity,
} = {}) =>
  pipe(
    assign({
      targetIn: get("target"),
      liveIn: get("live"),
    }),
    assign({
      target: (input) =>
        pipe(
          () => input,
          get("target", {}),
          defaultsDeep(input.propertiesDefault),
          removeOurTags,
          filterTarget(input),
          filterAll(input),
          filterTargetDefault,
          deepOmit(input.omitProperties),
          deepOmit(input.omitPropertiesDiff)
        )(),
      live: ({ live = {}, ...input }) =>
        pipe(
          () => live,
          removeOurTags,
          defaultsDeep(input.propertiesDefault),
          deepDefaults(input.propertiesDefaultArray),
          filterLive(input),
          filterAll(input),
          filterLiveDefault,
          deepPick(input.pickPropertiesCreate),
          deepOmit(input.omitProperties),
          deepOmit(input.omitPropertiesExtra),
          deepOmit(input.omitPropertiesDiff)
        )(),
    }),
    assign({
      live: omitLiveOnly({ userKeys: [...userKeysDefault, ...userKeys] }),
    }),
    assign({
      targetDiff: pipe(
        deepDiff({ from: get("target"), to: get("live") }),
        omitIfEmpty(["deleted", "updated", "added"])
      ),
      liveDiff: pipe(
        deepDiff({ from: get("live"), to: get("target") }),
        omitIfEmpty(["added", "updated", "deleted"])
      ),
      jsonDiff: diffJson({ from: get("live", {}), to: get("target", {}) }),
    }),
    assignHasDiff,
    tap((diff) => {
      assert(diff);
      // logger.debug(`compare ${tos(diff)}`);
    })
  );

// some(isPartOf("arn:aws:s3"))(["s3", "ec2"]) => true
export const isPartOf = (text) => (part) => text.includes(part);

const startPattern = (id) => new RegExp(`^${id}`, "i");

const replaceId = pipe(startPattern, (pattern) =>
  callProp("replace", pattern, "")
);

const buildGetId =
  ({ id = "", path = "id", providerConfig } = {}) =>
  ({ type, group, name, id: idResource }) =>
    pipe(
      tap(() => {
        assert(type);
        assert(name);
        assert(idResource);
        assert(providerConfig);
      }),
      () => "",
      append("getId({ type:'"),
      append(type),
      append("', group:'"),
      append(group),
      append("', name:"),
      append(replaceName({ providerConfig })(name)),
      unless(
        eq(path, "id"),
        pipe(append(", path:'"), append(path), append("'"))
      ),
      unless(
        or(
          () => isEmpty(id),
          pipe(() => idResource, eq(callProp("toLowerCase"), id.toLowerCase()))
        ),
        pipe(
          append(", suffix:'"),
          append(replaceId(idResource)(id)),
          append("'")
        )
      ),
      append("})")
    )();

export const replaceWithName =
  ({
    groupType,
    pathLive = "id",
    path = "name",
    providerConfig,
    lives,
    withSuffix = false,
  }) =>
  (Id) =>
    pipe(
      tap(() => {
        //assert(groupType);
        assert(lives);
      }),
      () => lives,
      when(() => groupType, filter(eq(get("groupType"), groupType))),
      find(
        pipe(get(pathLive), (id) =>
          pipe(
            () => Id,
            switchCase(
              () => groupType,
              switchCase(() => withSuffix, includes(id), eq(id)),
              or(
                callProp("startsWith", id),
                pipe(
                  includes(
                    `arn:aws:iam::cloudfront:user/CloudFront Origin Access Identity ${id}`
                  )
                )
              )
            )
          )()
        )
      ),
      switchCase(
        isEmpty,
        () => Id,
        pipe(
          all({
            getId: buildGetId({ path, providerConfig }),
            pattern: pipe(get(pathLive), (value) => new RegExp(value)),
          }),
          ({ getId, pattern }) =>
            () =>
              "`" + Id.replace(pattern, "${" + getId + "}") + "`"
        )
      )
    )();

const flattenObject =
  ({ filterKey = () => true, parentPath = [], accumulator = [] }) =>
  (properties = {}) =>
    pipe(
      () => properties,
      Object.entries,
      flatMap(([key, value]) =>
        pipe(
          () => value,
          switchCase(
            isObject,
            pipe(
              flattenObject({
                filterKey,
                parentPath: [...parentPath, key],
                accumulator,
              })
            ),
            pipe(() => filterKey(key)),
            pipe(() => [value]),
            pipe(() => [])
          )
        )()
      ),
      (results) => [...accumulator, results],
      flatten,
      uniq
    )();

const cidrToSubnetMaskLength = pipe(
  callProp("split", "/"),
  last,
  tap((subnetMaskLength) => {
    assert(Number.isInteger(Number(subnetMaskLength)));
  })
);

const hasBracket = includes("[]");
const removeBracket = pipe(callProp("replace", "[]", ""));

const findIdsByKeys =
  ([key, ...otherKeys]) =>
  (live) =>
    pipe(
      () => live,
      get(removeBracket(key)),
      switchCase(
        () => isEmpty(otherKeys),
        // Last key
        (result) => [result],
        // Go down
        switchCase(
          () => hasBracket(key),
          // tap((values) => {
          //   assert(Array.isArray(values));
          // }),
          flatMap(findIdsByKeys(otherKeys)),
          findIdsByKeys(otherKeys)
        )
      ),
      filterOut(isEmpty)
    )();

export const findIdsByPath =
  ({ pathId }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live);
        assert(pathId);
      }),
      () => pathId,
      callProp("split", "."),
      (keys) => findIdsByKeys(keys)(live),
      filterOut(isEmpty)
    )();

export {
  configProviderDefault,
  omitIfEmpty,
  differenceObject,
  typeFromResources,
  groupFromResources,
  removeOurTags,
  assignHasDiff,
  buildGetId,
  flattenObject,
  cidrToSubnetMaskLength,
};
