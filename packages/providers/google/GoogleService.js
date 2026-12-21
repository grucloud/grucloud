import assert from "node:assert";

import {
  all,
  filter,
  filterOut,
  get,
  isEmpty,
  keys,
  map,
  not,
  pipe,
  pluck,
  switchCase,
  tap,
} from "riocuru";

import AxiosMaker from "@grucloud/core/AxiosMaker.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProvider" });

import { retryCallOnError } from "@grucloud/core/Retry.js";

const createAxiosGeneric = ({ accessToken }) =>
  AxiosMaker({
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

const createAxiosService = ({ accessToken, projectId }) =>
  AxiosMaker({
    baseURL: `https://serviceusage.googleapis.com/v1/projects/${projectId}`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

export const serviceEnable = ({
  accessToken,
  projectId,
  region,
  servicesApiMap,
}) =>
  pipe(
    tap(() => {
      assert(region);
    }),
    all({
      axiosService: pipe(() => ({ accessToken, projectId }), createAxiosService),
      axios: pipe(() => ({ accessToken, projectId }), createAxiosGeneric),
      servicesApis: () => keys(servicesApiMap),
    }),
    ({ axiosService, axios, servicesApis }) =>
      pipe(
        tap(() => {
          console.log(
            `Enabling ${servicesApis.length} services: ${servicesApis.join(
              ", "
            )}`
          );
        }),
        () => ({
          name: `get("/services?filter=state:ENABLED")`,
          fn: pipe(() => "/services?filter=state:ENABLED", axiosService.get),
          config: { retryCount: 20, retryDelay: 2e3 },
          shouldRetryOnException: ({ error }) =>
            [403].includes(error.response?.status),
        }),
        retryCallOnError,
        get("data.services"),
        tap((xxx) => {
          logger.debug("services");
        }),
        pluck("config.name"),
        (servicesEnabled = []) =>
          pipe(
            servicesApis,
            filterOut((service) => servicesEnabled.includes(service))
          ),
        switchCase(
          not(isEmpty),
          pipe(
            tap((serviceIds) => {
              logger.info(`Enabling ${serviceIds.length} services`);
            }),
            tap((serviceIds) =>
              axiosService.post("/services:batchEnable", { serviceIds })
            ),
            tap(() => {
              console.log(
                `Waiting for services to take off, may take up to 10 minutes`
              );
            }),
            map((serviceId) =>
              pipe(
                () => servicesApiMap[serviceId].url({ projectId, region }),
                (url) => ({
                  name: `check for serviceId ${serviceId}, getting ${url}`,
                  fn: pipe(
                    () => ({
                      url,
                      method: servicesApiMap[serviceId].method ?? "GET",
                    }),
                    axios.request
                  ),
                  config: { retryCount: 120, retryDelay: 10e3 },
                  shouldRetryOnException: ({ error }) =>
                    [403].includes(error.response?.status),
                }),
                retryCallOnError,
                tap(() => {
                  console.log(`Service ${serviceId} is up`);
                })
              )()
            ),
            tap(() => {
              logger.info(`services up and running`);
            })
          ),
          tap(() => {
            console.log("Services already enabled");
          })
        )
      )()
  )();

export const serviceDisable = ({ accessToken, projectId, servicesApiMap }) =>
  pipe(
    all({
      axios: pipe(() => ({ accessToken, projectId }), createAxiosService),
      servicesApis: () => keys(servicesApiMap),
    }),
    ({ axios, servicesApis }) =>
      pipe(
        tap(() => {
          console.log(
            `Disabling ${servicesApis.length} services: ${servicesApis.join(
              ", "
            )}`
          );
        }),
        () => "/services?filter=state:ENABLED",
        axios.get,
        get("data.services"),
        tap((xxx) => {
          logger.debug("services");
        }),
        pluck("config.name"),
        (servicesEnabled = []) =>
          pipe(
            servicesApis,
            filter((service) => servicesEnabled.includes(service))
          ),
        switchCase(
          not((serviceIds) => isEmpty(serviceIds)),
          pipe(
            tap((serviceIds) => {
              logger.info(`Disabled ${serviceIds.length} services`);
            }),
            map((serviceId) =>
              axios.post(`/services/${serviceId}:disable`, {
                disableDependentServices: true,
              })
            ),
            tap((xxx) => {
              console.log("Services disabled");
            })
          ),
          tap(() => {
            console.log("Services already disabled");
          })
        )
      )()
  )();
