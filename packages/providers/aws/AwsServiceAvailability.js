import assert from "node:assert";
import { SSM } from "@aws-sdk/client-ssm";
import fs from "node:fs/promises";
import path from "node:path";
import { callProp, identity, map, pipe, pluck, switchCase, tap } from "riocuru";

const ssm = new SSM({});

// Lists every page, following NextToken.
const listPages = ({ client, method, property, payload, NextToken, data }) =>
  pipe(
    () => client[method]({ NextToken, ...payload }),
    (result) =>
      pipe(
        [...data, ...result[property]],
        switchCase(
          () => result.NextToken,
          (data) =>
            listPages({
              client,
              method,
              property,
              payload,
              NextToken: result.NextToken,
              data,
            }),
          identity
        )
      )
  )();

const listApi =
  ({ client, method, property }) =>
  (payload) =>
    listPages({ client, method, property, payload, data: [] });

// https://aws.amazon.com/blogs/aws/new-query-for-aws-regions-endpoints-and-more-using-aws-systems-manager-parameter-store/
const fetchServiceAvailability = () =>
  pipe(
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
      pipe(
        () => region,
        fetchServiceAvailabilityPerRegion,
        (services) => ({ region, services })
      )()
    ),
    callProp("sort", (a, b) => a.region.localeCompare(b.region))
  )();

const fetchServiceAvailabilityPerRegion = (region) =>
  pipe(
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
    callProp("sort", (a, b) => a.localeCompare(b))
  )();

export { fetchServiceAvailability };

export const saveFile =
  ({ filename }) =>
  (content) =>
    pipe(
      tap((params) => {
        assert(content);
        assert(filename);
      }),
      () => path.resolve(import.meta.dirname, filename),
      (filenameResolved) =>
        fs.writeFile(filenameResolved, JSON.stringify(content, null, 4))
    )();
