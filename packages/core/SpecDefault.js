import assert from "assert";
import {
  and,
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  get,
  identity,
  isEmpty,
  isString,
  map,
  pipe,
  prepend,
  tap,
  unless,
  values,
} from "riocuru";
const buildGroupKey = unless(isEmpty, prepend("::"));

const resourceKeyDefault = pipe(
  tap((resource) => {
    assert(resource.providerName);
    assert(resource.type);
    assert(resource.name);
    assert(isString(resource.name));
  }),
  ({
    providerName,
    type,
    group = "",
    properties,
    name,
    dependencies,
    id,
    live,
  }) => `${providerName}${buildGroupKey(group)}::${type}::${name ?? id}`
);

const SpecDefault = ({ providerName }) => ({
  providerName,
  listOnly: false,
  isOurMinion: () => () => false,
  propertiesDefault: {},
  propertiesDefaultArray: [],
  omitProperties: [],
  omitPropertiesExtra: [],
  // Removing them from the resource is an update, see omitLiveOnly
  propertiesRemovable: [],
  dependencies: {},
  // The group types destroyed before this one, although they do not depend on it:
  // they need it to stop properly.
  destroyAfter: [],
  resourceKey: resourceKeyDefault,
  getAll: {},
  create: { postCreate: () => identity },
  destroy: { postDestroy: () => identity },
  displayResource: () => identity,
  // ({ config, dependencies }) => (properties) => what the resource costs, see cost.js: undefined when
  // not known. dependencies() gives the resources, whose getProperties() gives their properties.
  cost: () => () => undefined,
  hideResource: () => () => false,
  findResource: ({ resources, name, lives }) =>
    pipe(
      tap((params) => {
        assert(resources);
        assert(name);
      }),
      () => resources,
      //TODO check for multiple default and assert
      find(and(eq(get("name"), name), get("live")))
      // tap.if(isEmpty, () => {
      //   logger.info(
      //     `findResource: Cannot find resource '${name}', ${JSON.stringify(
      //       resources,
      //       null,
      //       4
      //     )}`
      //   );
      // })
    )(),
  findDefault: ({ resources }) =>
    pipe(
      () => resources,
      //TODO check for multiple default and assert
      find(get("isDefault")),
      tap((live) => {
        assert(live, `Cannot find default resource`);
      })
    )(),
});
const buildGroupType = ({ group, type }) => `${group}::${type}`;

export const createSpec =
  ({ config, defaultOptions = { group: "" } }) =>
  (spec) =>
    pipe(
      () => ({ ...SpecDefault(config), ...spec }),
      defaultsDeep(defaultOptions),
      assign({
        groupType: buildGroupType,
      }),
      unless(
        get("dependsOn"),
        assign({
          dependsOn: pipe(get("dependencies"), values, map(buildGroupType)),
        })
      ),
      unless(
        get("dependsOnList"),
        assign({
          dependsOnList: pipe(
            get("dependencies"),
            filter(get("parent")),
            values,
            map(buildGroupType)
          ),
        })
      ),
      assign({
        dependsOnType: pipe(
          get("dependencies"),
          filter(get("dependsOnTypeOnly")),
          values,
          map(buildGroupType)
        ),
      }),
      assign({
        dependsOnTypeDestroy: pipe(
          get("dependencies"),
          filterOut(get("ignoreOnDestroy")),
          values,
          map(buildGroupType)
        ),
      })
    )();
