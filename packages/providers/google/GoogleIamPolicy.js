import {
  all,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  get,
  isDeepEqual,
  isEmpty,
  map,
  not,
  pipe,
  prepend,
  switchCase,
  tap,
  uniq,
  when,
} from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleIamPolicy" });
import { tos } from "@grucloud/core/tos.js";
import { ServiceAccountEmail } from "./GoogleCommon.js";

const rolesDefault = [
  "iam.serviceAccountAdmin",
  "compute.admin",
  "storage.admin",
  "storage.objectAdmin",
  "dns.admin",
  //"domains.admin",
  "editor",
  "resourcemanager.projectIamAdmin",
  "run.admin",
];

const bindingsAdd = ({ currentBindings, rolesToAdd, member }) =>
  pipe(
    () => pipe(rolesToAdd, map(prepend("roles/"))),
    (rolesToAddPrefixed) =>
      pipe(
        currentBindings,
        tap(() => {
          console.log(
            `Bind ${rolesToAdd.length} roles: ${rolesToAdd.join(
              ", "
            )} to member: ${member}`
          );
        }),
        map(({ role, members }) => ({
          role,
          members: pipe(
            members,
            when(
              () => rolesToAddPrefixed.includes(role),
              pipe((members) => [...members, member], uniq)
            )
          ),
        })),
        (bindings) =>
          pipe(
            () =>
              pipe(
                rolesToAddPrefixed,
                filterOut((role) => pipe(bindings, find(eq(get("role"), role))))
              ),
            map((role) => ({ role, members: [member] })),
            (newBindings) => [...bindings, ...newBindings]
          )(),
        tap((xx) => {
          logger.debug("bindingsAdd");
        })
      )
  )();

const bindingsRemove = ({ currentBindings, memberToRemove }) =>
  pipe(
    currentBindings,
    tap(() => {
      console.log(`Remove Bindings for member: ${memberToRemove}`);
    }),
    map(
      all({
        role: get("role"),
        members: pipe(
          get("members"),
          filter((member) => member != memberToRemove),
          filterOut(callProp("startsWith", "deleted:"))
        ),
      })
    ),
    filterOut(pipe(get("members"), isEmpty)),
    tap((xx) => {
      logger.debug("bindingsRemove");
    })
  );

const createHttpClientIam = ({ projectId, accessToken }) =>
  HttpClient({
    baseURL: `https://cloudresourcemanager.googleapis.com/v1/projects/${projectId}`,
    onHeaders: () => ({
      Authorization: `Bearer ${accessToken}`,
    }),
  });

const MemberServiceAccount = ({ serviceAccountName, projectId }) =>
  `serviceAccount:${ServiceAccountEmail({
    serviceAccountName,
    projectId,
  })}`;

export const iamPolicyAdd = ({ accessToken, projectId, serviceAccountName }) =>
  pipe(
    all({
      httpClient: pipe(() => ({ projectId, accessToken }), createHttpClientIam),
      member: pipe(
        () => ({ serviceAccountName, projectId }),
        MemberServiceAccount
      ),
    }),
    ({ httpClient, member }) =>
      pipe(
        tap(() => {
          logger.debug("getting iam policy");
        }),
        () => ":getIamPolicy",
        httpClient.post,
        get("data"),
        (currentPolicy) =>
          pipe(
            all({
              etag: () => currentPolicy.etag,
              bindings: pipe(
                () => ({
                  currentBindings: currentPolicy.bindings,
                  rolesToAdd: rolesDefault,
                  member,
                }),
                bindingsAdd
              ),
            }),
            switchCase(
              not(pipe(get("bindings"), isDeepEqual(currentPolicy.bindings))),
              pipe(
                tap((newPolicy) => {
                  logger.debug(`updating iam policy`);
                  logger.debug(tos(currentPolicy));
                  logger.debug(`new policy:`);
                  logger.debug(tos(newPolicy));
                }),
                (policy) => httpClient.post(":setIamPolicy", { policy }),
                tap((xx) => {
                  logger.debug("iam policy updated");
                })
              ),
              tap(() => {
                console.log(`Iam policy already up to date`);
              })
            )
          )()
      )()
  )();

export const iamPolicyRemove = ({
  accessToken,
  projectId,
  serviceAccountName,
}) =>
  pipe(
    all({
      httpClient: pipe(() => ({ projectId, accessToken }), createHttpClientIam),
      memberToRemove: pipe(
        () => ({
          serviceAccountName,
          projectId,
        }),
        MemberServiceAccount
      ),
    }),
    tap(({ memberToRemove }) => {
      console.log(`Removing Iam binding for member ${memberToRemove} `);
    }),
    ({ httpClient, memberToRemove }) =>
      pipe(
        tap(() => {
          logger.debug("getting iam policy");
        }),
        () => ":getIamPolicy",
        httpClient.post,
        get("data"),
        (currentPolicy) =>
          pipe(
            tap(() => {
              logger.debug("iamPolicyRemove ");
            }),
            all({
              etag: () => currentPolicy.etag,
              bindings: pipe(
                () => ({
                  currentBindings: currentPolicy.bindings,
                  memberToRemove,
                }),
                bindingsRemove
              ),
            }),
            switchCase(
              not(pipe(get("bindings"), isDeepEqual(currentPolicy.bindings))),
              pipe(
                tap((newPolicy) => {
                  logger.debug(`updating iam policy`);
                  logger.debug(tos(currentPolicy));
                  logger.debug(`new policy:`);
                  logger.debug(tos(newPolicy));
                }),
                (policy) => httpClient.post(":setIamPolicy", { policy }),
                tap((xx) => {
                  logger.debug("iam policy updated");
                })
              ),
              tap(() => {
                console.log(`Iam policy already up to date`);
              })
            )
          )()
      )()
  )();
