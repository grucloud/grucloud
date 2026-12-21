import assert from "assert";
import {
  all,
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
  tap,
  values,
  when,
} from "riocuru";
import createLogger from "./logger.js";
const logger = createLogger({ prefix: "Lives" });

const toGroupType = ({ group, type }) => `${group}::${type}`;

export const createLives = () => {
  const mapPerType = new Map();

  const getMapByIdByGroupType = (groupType) =>
    mapPerType.get(groupType) ?? new Map();

  const getResourcesAll = pipe(
    () => mapPerType,
    values,
    flatMap(values),
    callProp("sort", (a, b) =>
      `${a.providerName}${a.groupType}${a.name}`.localeCompare(
        `${b.providerName}${b.groupType}${b.name}`
      )
    )
  );

  const toJSON = () =>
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

  const getByType = ({ type, group, providerName }) =>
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

  const getMapValue = (mapById) => (key) => mapById.get(key);
  const setMapValue = (mapById, resource) => (key) =>
    mapById.set(key, resource);

  const getById =
    ({ providerName, type, group }) =>
    (id = "") =>
      pipe(
        tap(() => {
          if (!isString(id)) {
            assert(isString(id));
          }
        }),
        () => ({ group, type }),
        toGroupType,
        getMapByIdByGroupType,
        (mapById) => pipe(id, callProp("toLowerCase"), getMapValue(mapById))
      )();

  const getByName =
    ({ providerName, type, group }) =>
    (name) =>
      pipe(
        // tap(() => {
        //   logger.debug(`getByName ${group}::${type}, name: ${name}`);
        // }),
        getByType({ providerName, type, group }),
        find(eq(get("name"), name))
      )();

  return {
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
          if (isEmpty(resource.live)) {
            logger.error(`live addResource no live for ${groupType}`);
            assert(false);
          }
        }),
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
    addResources: ({ groupType, resources = [], error: latestError }) => {
      assert(groupType);
      assert(
        or(
          () => Array.isArray(resources),
          () => latestError
        )()
      );
      // logger.info(
      //   `live addResources ${JSON.stringify({
      //     //providerName: resources[0].providerName,
      //     groupType,
      //     resourceCount: size(resources),
      //   })}`
      // );

      if (isEmpty(resources)) {
        return;
      }
      const mapById = getMapByIdByGroupType(groupType);

      return pipe(
        () => resources,
        map((resource) =>
          pipe(
            () => resource,
            get("id"),
            tap((id) => {
              assert(id);
            }),
            callProp("toLowerCase"),
            tap((id) => {
              if (mapById.get(id)) {
                logger.info(
                  `live addResources ${groupType}, id: '${id}' already exists`
                );
              }
              mapById.set(id, resource);
            })
          )()
        ),
        tap((params) => {
          mapPerType.set(groupType, mapById);
        })
      )();
    },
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
  };
};
