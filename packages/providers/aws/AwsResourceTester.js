import assert from "node:assert";
import {
  all,
  and,
  get,
  includes,
  isIn,
  map,
  not,
  or,
  pipe,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";

import { AwsProvider } from "./AwsProvider.js";

const ignoreTestErrorCodes = [
  "AccessDeniedException",
  "AccessDenied",
  "OrganizationAccessDeniedException",
  "UnauthorizedOperation",
  "ResourceNotFoundException",
];

const isIgnoredTestError = or(
  pipe(get("name"), isIn(ignoreTestErrorCodes)),
  pipe(get("code"), isIn(ignoreTestErrorCodes)),
  pipe(
    get("message", ""),
    or(
      includes("not authorized"),
      includes("not the admin account"),
      includes("not a management account"),
      includes("not organization administrator")
    )
  )
);

const testList = ({ provider, client }) =>
  pipe(
    all({ lives: () => provider.lives, config: () => provider.getConfig() }),
    client.getList,
    tap(({ items }) => {
      assert(items);
    })
  );

const testDelete = ({ provider, client, livesNotFound }) =>
  pipe(
    all({ config: () => provider.getConfig() }),
    livesNotFound,
    map.series(
      pipe(
        (live) => ({
          live,
          lives: provider.lives,
          config: provider.getConfig(),
        }),
        client.destroy
      )
    )
  )();

const testGetById = ({ provider, client, livesNotFound }) =>
  pipe(
    all({ config: () => provider.getConfig() }),
    livesNotFound,
    map.series(
      pipe(
        client.getById({ lives: provider.lives, config: provider.getConfig() }),
        tap((result) => {
          assert(result == undefined, "getById");
        })
      )
    )
  )();

const testGetByName = ({ client, provider, nameNotFound }) =>
  pipe(
    all({
      name: nameNotFound,
      lives: () => provider.lives,
      config: () => provider.getConfig(),
      properties:
        () =>
        ({}) => ({}),
      resolvedDependencies: () => ({}),
    }),
    client.getByName,
    tap((result) => {
      assert(result == undefined);
    })
  )();

export const awsResourceTest = ({
  groupType,
  config = () => ({
    includeAllResources: true,
    excludeGroups: ["MediaConvert"],
  }),
  livesNotFound,
  nameNotFound = "idonotexist",
  skipDelete,
  skipList,
  skipGetById,
  skipGetByName,
}) =>
  pipe(
    tap((params) => {
      assert(groupType);
    }),
    () => ({ config }),
    AwsProvider,
    (provider) =>
      pipe(
        () => provider.start(),
        () => ({
          groupType,
        }),
        provider.getClient,

        (client) =>
          tryCatch(
            pipe(
              when(
                not(() => skipList),
                testList({ provider, client })
              ),

              when(
                not(() => skipGetByName),
                pipe(() => ({ provider, client, nameNotFound }), testGetByName)
              ),

              when(
                and(
                  not(() => skipDelete),
                  () => livesNotFound
                ),
                pipe(() => ({ provider, client, livesNotFound }), testDelete)
              ),

              when(
                and(
                  not(() => skipGetById),
                  () => livesNotFound
                ),
                pipe(() => ({ provider, client, livesNotFound }), testGetById)
              )
            ),
            unless(isIgnoredTestError, (error) => Promise.reject(error))
          )()
      )()
  )();
