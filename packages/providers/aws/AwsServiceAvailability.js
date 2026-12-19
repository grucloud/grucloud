import assert from "node:assert";
import { SSM } from "@aws-sdk/client-ssm";
import fs from "node:fs/promises";
import path from "node:path";
import rubico from "rubico";
const { pipe, tap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { pluck, callProp } = rubicoX;

const ssm = new SSM({});

const listApi =
  ({ client, method, property }) =>
  async (payload) => {
    let NextToken;
    let data = [];
    do {
      const result = await client[method]({
        NextToken,
        ...payload,
      });
      NextToken = result.NextToken;
      data = [...data, ...result[property]];
    } while (NextToken);
    return data;
  };

// https://aws.amazon.com/blogs/aws/new-query-for-aws-regions-endpoints-and-more-using-aws-systems-manager-parameter-store/
const fetchServiceAvailability = () =>
  pipe([
    () => ({
      Path: `/aws/service/global-infrastructure/regions`,
    }),
    listApi({
      client: ssm,
      method: "getParametersByPath",
      property: "Parameters",
    }),
    pluck("Value"),
    map.pool(6, (region) =>
      pipe([
        () => region,
        fetchServiceAvailabilityPerRegion,
        (services) => ({ region, services }),
      ])()
    ),
    callProp("sort", (a, b) => a.region.localeCompare(b.region)),
  ])();

const fetchServiceAvailabilityPerRegion = (region) =>
  pipe([
    tap((params) => {
      assert(ssm);
      assert(region);
    }),
    () => ({
      Path: `/aws/service/global-infrastructure/regions/${region}/services`,
    }),
    listApi({
      client: ssm,
      method: "getParametersByPath",
      property: "Parameters",
    }),
    pluck("Value"),
    callProp("sort", (a, b) => a.localeCompare(b)),
  ])();

export { fetchServiceAvailability };

export const saveFile =
  ({ filename }) =>
  (content) =>
    pipe([
      tap((params) => {
        assert(content);
        assert(filename);
      }),
      () => path.resolve(import.meta.dirname, filename),
      (filenameResolved) =>
        fs.writeFile(filenameResolved, JSON.stringify(content, null, 4)),
    ])();
