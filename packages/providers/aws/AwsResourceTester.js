import assert from "node:assert";
import { and, callProp, map, not, pipe, tap, when } from "riocuru";

import { AwsProvider } from "./AwsProvider.js";

const testList = ({ provider, client }) =>
  pipe(
    () => ({ lives: provider.lives, config: provider.getConfig() }),
    client.getList,
    tap(({ items }) => {
      assert(items);
    })
  );

const testDelete = ({ provider, client, livesNotFound }) =>
  pipe(
    () => ({ config: provider.getConfig() }),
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
    () => ({ config: provider.getConfig() }),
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
    () => ({
      name: nameNotFound,
      lives: provider.lives,
      config: provider.getConfig(),
      properties: ({}) => ({}),
      resolvedDependencies: {},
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
          )()
      )()
  )();
