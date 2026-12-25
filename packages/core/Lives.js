import assert from "assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  find,
  flatMap,
  get,
  groupBy,
  isEmpty,
  isString,
  map,
  or,
  pipe,
  some,
  switchCase,
  tap,
  values,
  when,
} from "riocuru";
import createLogger from "./logger.js";
const logger = createLogger({ prefix: "Lives" });

const toGroupType = ({ group, type }) => `${group}::${type}`;

const getMapValue = (mapById) => (key) => mapById.get(key);
const setMapValue = (mapById, resource) => (key) => mapById.set(key, resource);

const makeGetMapByIdByGroupType = (mapPerType) => (groupType) =>
  mapPerType.get(groupType) ?? new Map();

const makeGetResourcesAll = (mapPerType) =>
  pipe(
    () => mapPerType,
    values,
    flatMap(values),
    callProp("sort", (a, b) =>
      `${a.providerName}${a.groupType}${a.name}`.localeCompare(
        `${b.providerName}${b.groupType}${b.name}`
      )
    )
  );

const makeToJSON = (getResourcesAll) => () =>
  pipe(
    tap(() => {
      logger.debug(`toJSON `);
    }),
    getResourcesAll,
    groupBy("providerName"),
    map.entries(([providerName, resourcesPerType]) => [
      providerName,
      pipe(
        () => resourcesPerType,
        all({
          error: some(get("error")),
          results: pipe(
            groupBy("groupType"),
            map.entries(([groupType, resources]) => [
              groupType,
              { groupType, resources },
            ]),
            values
          ),
        }),
        defaultsDeep({ providerName, kind: "livesPerType" })
      )(),
    ]),
    values,
    tap((params) => {
      logger.debug(`toJSON done`);
    })
  )();

const makeGetByType =
  (getMapByIdByGroupType) =>
  ({ type, group, providerName }) =>
    pipe(
      tap(() => {
        assert(type);
      }),
      () => ({ group, type }),
      toGroupType,
      getMapByIdByGroupType,
      (mapById) => [...mapById.values()],
      when(() => providerName, filter(eq(get("providerName"), providerName)))
      // tap((resources) => {
      //   logger.debug(
      //     `getByType ${JSON.stringify({
      //       type,
      //       group,
      //       count: size(resources),
      //     })}`
      //   );
      // }),
    );

const makeGetById =
  (getMapByIdByGroupType) =>
  ({ providerName, type, group }) =>
  (id = "") =>
    pipe(
      tap(() => {
        assert(isString(id));
      }),
      () => ({ group, type }),
      toGroupType,
      getMapByIdByGroupType,
      (mapById) => pipe(id, callProp("toLowerCase"), getMapValue(mapById))
    )();

const makeGetByName =
  (getByType) =>
  ({ providerName, type, group }) =>
  (name) =>
    pipe(
      // tap(() => {
      //   logger.debug(`getByName ${group}::${type}, name: ${name}`);
      // }),
      getByType({ providerName, type, group }),
      find(eq(get("name"), name))
    )();

export const createLives = pipe(
  () => ({ mapPerType: new Map() }),
  assign({
    getMapByIdByGroupType: pipe(get("mapPerType"), makeGetMapByIdByGroupType),
    getResourcesAll: pipe(get("mapPerType"), makeGetResourcesAll),
  }),
  assign({
    toJSON: pipe(get("getResourcesAll"), makeToJSON),
    getByType: pipe(get("getMapByIdByGroupType"), makeGetByType),
    getById: pipe(get("getMapByIdByGroupType"), makeGetById),
  }),
  assign({
    getByName: pipe(get("getByType"), makeGetByName),
  }),
  ({
    mapPerType,
    getMapByIdByGroupType,
    getResourcesAll,
    toJSON,
    getByType,
    getById,
    getByName,
  }) => ({
    get error() {
      logger.info("get error");
      //TODO
      return false;
      //return any(get("error"))(toJSON());
    },
    addResource: ({ groupType, resource }) =>
      pipe(
        tap((params) => {
          logger.debug(
            `live addResource ${groupType}, ${JSON.stringify({
              providerName: resource.providerName,
              mapPerTypeSize: mapPerType.size,
            })}`
          );
          assert(groupType);
          assert(resource);
          assert(
            isString(resource.id),
            `'${JSON.stringify(
              resource.id
            )}' is not a string, groupType: ${groupType}`
          );
        }),
        tap.if(
          pipe(() => resource, get("live"), isEmpty),
          () => {
            logger.error(`live addResource no live for ${groupType}`);
            assert(false);
          }
        ),
        () => groupType,
        getMapByIdByGroupType,
        // tap((mapById) => {
        //   logger.info(
        //     `live addResource ${JSON.stringify({
        //       id: resource.id,
        //       providerName: resource.providerName,
        //       groupType,
        //       mapSize: mapById.size,
        //     })}`
        //   );
        // }),
        tap((mapById) =>
          pipe(
            resource,
            get("id"),
            callProp("toLowerCase"),
            setMapValue(mapById, resource)
          )
        ),
        tap((mapById) => {
          mapPerType.set(groupType, mapById);
        })
      )(),
    addResources: ({ groupType, resources = [], error: latestError }) =>
      pipe(
        tap(() => {
          assert(groupType);
          assert(
            or(
              () => Array.isArray(resources),
              () => latestError
            )()
          );
        }),
        () => resources,
        switchCase(
          isEmpty,
          undefined,
          pipe(
            () => groupType,
            getMapByIdByGroupType,
            (mapById) =>
              pipe(
                () => resources,
                map((resource) =>
                  pipe(
                    () => resource,
                    get("id"),
                    tap((id) => {
                      assert(id);
                    }),
                    callProp("toLowerCase"),
                    tap.if(
                      (id) => mapById.get(id),
                      (id) => {
                        logger.info(
                          `live addResources ${groupType}, id: '${id}' already exists`
                        );
                      }
                    ),
                    tap((id) => {
                      mapById.set(id, resource);
                    })
                  )()
                ),
                tap(() => {
                  mapPerType.set(groupType, mapById);
                })
              )()
          )
        )
      )(),
    get json() {
      logger.info(`toJSON`);
      return toJSON();
    },
    // remove
    toJSON,
    getByProvider: ({ providerName }) =>
      pipe(
        getResourcesAll,
        filter(eq(get("providerName"), providerName)),
        groupBy("groupType"),
        map.entries(([groupType, resources]) => [
          groupType,
          { groupType, resources },
        ]),
        values
      )(),
    getByType,
    getById,
    getByName,
  })
);
