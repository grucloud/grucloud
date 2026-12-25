import assert from "node:assert";
import { all, eq, find, first, get, or, pipe, tap } from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

const getGraphqlApi = ({ provider }) =>
  pipe(
    () => ({ options: { types: ["AppSync::GraphqlApi"] } }),
    provider.listLives,
    get("results"),
    find(eq(get("groupType"), "AppSync::GraphqlApi")),
    get("resources"),
    first,
    get("live")
  )();

const hook = ({ provider }) => {
  return {
    name: "GraphqlApi",
    onDeployed: {
      init: pipe(
        () => ({ provider }),
        getGraphqlApi,
        tap((params) => {
          assert(true);
        }),
        all({
          graphqlUrl: get("uris.GRAPHQL"),
          apiKey: pipe(get("apiKeys"), first, get("id")),
        }),
        tap(({ graphqlUrl, apiKey }) => {
          assert(graphqlUrl);
          assert(apiKey);
        }),
        ({ graphqlUrl, apiKey }) => ({
          client: HttpClient({
            timeout: 15e3,
            baseURL: graphqlUrl,
            onHeaders: () => ({ "x-api-key": apiKey }),
          }),
        })
      ),
      actions: [
        {
          name: "Mutation ",
          command: pipe(({ client }) =>
            retryCallOnError({
              name: `query MyQuery`,
              fn: () =>
                client.request("", {
                  method: "POST",
                  data: {
                    query: `
                    mutation MyMutation ($id:ID!, $name:String!){
                      createNote(note: {completed: false, id: $id, name: $name}) {
                        completed
                        id
                        name
                      }
                    }
                    `,
                    variables: {
                      id: "123",
                      name: "my-note",
                    },
                  },
                }),
              shouldRetryOnException: or(eq(get("error.code"), "ENOTFOUND")),
              isExpectedResult: pipe(
                tap(({ data }) => {
                  assert(
                    !data.errors,
                    `error ${JSON.stringify(data.errors, null, 4)}`
                  );
                }),
                eq(get("status"), 200)
              ),
              config: { retryCount: 10, retryDelay: 5e3 },
            })
          ),
        },
        {
          name: "Query",
          command: pipe(({ client }) =>
            retryCallOnError({
              name: `query MyQuery`,
              fn: () =>
                client.request("", {
                  method: "POST",
                  data: {
                    query: `
                    query MyQuery {
                      listNotes {
                        completed
                        id
                        name
                      }
                    }
                `,
                  },
                }),
              shouldRetryOnException: or(eq(get("error.code"), "ENOTFOUND")),
              isExpectedResult: pipe(
                tap((params) => {
                  assert(true);
                }),
                eq(get("status"), 200)
              ),
              config: { retryCount: 10, retryDelay: 5e3 },
            })
          ),
        },
      ],
    },
  };
};

export { hook as default, hook as "module.exports" };
