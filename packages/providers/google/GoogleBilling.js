import assert from "node:assert";

import { filter, first, get, isEmpty, pipe, switchCase, tap } from "riocuru";

import AxiosMaker from "@grucloud/core/AxiosMaker.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProvider" });
import { tos } from "@grucloud/core/tos.js";

const createAxiosBilling = ({ accessToken, projectId }) =>
  AxiosMaker({
    baseURL: `https://cloudbilling.googleapis.com/v1`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

export const billingEnable = ({ accessToken, projectId }) =>
  pipe(
    tap(() => {
      console.log(`Setup billing`);
    }),
    () => ({ accessToken }),
    createAxiosBilling,
    (axiosBilling) =>
      pipe(
        tap(() => {
          logger.debug(`billingEnable for project ${projectId}`);
        }),
        () => `/projects/${projectId}/billingInfo`,
        axiosBilling.get,
        get("data"),
        tap((billingInfo) => {
          logger.debug(`billingEnable billingInfo for project: ${billingInfo}`);
        }),
        switchCase(
          get("billingEnabled"),
          tap((billingInfo) => {
            console.log(
              `billing '${billingInfo.billingAccountName}' already enabled`
            );
            logger.debug(`billing already enabled`);
          }),
          pipe(
            () => `/billingAccounts`,
            axiosBilling.get,
            get("data.billingAccounts"),
            tap((billingAccounts) => {
              logger.debug(
                `billingEnable billingAccounts: ${tos(billingAccounts)}`
              );
            }),
            filter(get("open")),
            switchCase(
              isEmpty,
              () => Promise.reject(new Error("no active billing account")),
              pipe(
                first,
                tap((billingAccount) => {
                  logger.debug(
                    `enabling billing account ${tos(billingAccount)}`
                  );
                }),
                tap((billingAccount) =>
                  axiosBilling.put(`/projects/${projectId}/billingInfo`, {
                    billingAccountName: billingAccount.name,
                    billingEnabled: true,
                  })
                ),
                tap(() => {
                  logger.debug(`billing account enabled`);
                })
              )
            )
          )
        )
      )()
  )();

export const billingDisable = ({ accessToken, projectId }) =>
  pipe(
    tap(() => {
      console.log(`Disable billing`);
    }),
    () => ({ accessToken }),
    createAxiosBilling,
    (axiosBilling) =>
      pipe(
        tap(() => {
          logger.debug(`billingDisable for project ${projectId}`);
        }),
        () => `/projects/${projectId}/billingInfo`,
        axiosBilling.get,
        get("data"),
        tap((billingInfo) => {
          logger.debug(`billingDisable billingInfo: ${billingInfo}`);
        }),
        switchCase(
          get("billingEnabled"),
          pipe(
            tap((billingInfo) => {
              console.log(`billing '${billingInfo.billingAccountName}'`);
              logger.debug(`disable billing`);
            }),
            tap((billingInfo) =>
              axiosBilling.put(`/projects/${projectId}/billingInfo`, {
                billingAccountName: billingInfo.billingAccountName,
                billingEnabled: false,
              })
            ),
            tap((billingInfo) => {
              console.log(
                `billing '${billingInfo.billingAccountName}' disabled`
              );
            })
          ),
          tap(() => {
            logger.debug(`billing already disabled`);
          })
        )
      )()
  )();
