import {
  filter,
  filterOut,
  find,
  get,
  isDeepEqual,
  isEmpty,
  map,
  not,
  pipe,
  switchCase,
  tap,
  uniq,
  when,
} from "riocuru";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";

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
    () =>
      pipe(
        rolesToAdd,
        map((role) => `roles/${role}`)
      ),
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
              (members) => uniq([...members, member])
            )
          ),
        })),
        (bindings) =>
          pipe(
            () =>
              pipe(
                rolesToAddPrefixed,
                filterOut((role) =>
                  find((binding) => binding.role === role)(bindings)
                )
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
    map(({ role, members }) => ({
      role,
      members: pipe(
        members,
        filter((member) => member != memberToRemove),
        filterOut((member) => member.startsWith("deleted:"))
      ),
    })),
    filterOut((binding) => isEmpty(binding.members)),
    tap((xx) => {
      logger.debug("bindingsRemove");
    })
  );

const createAxiosIam = ({ projectId, accessToken }) =>
  AxiosMaker({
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

export const iamPolicyAdd = ({
  accessToken,
  projectId,
  serviceAccountName,
}) => {
  const axios = createAxiosIam({ projectId, accessToken });
  const member = MemberServiceAccount({ serviceAccountName, projectId });

  return pipe(
    tap(() => {
      logger.debug("getting iam policy");
    }),
    () => axios.post(":getIamPolicy"),
    get("data"),
    (currentPolicy) =>
      pipe(
        () => ({
          etag: currentPolicy.etag,
          bindings: bindingsAdd({
            currentBindings: currentPolicy.bindings,
            rolesToAdd: rolesDefault,
            member,
          }),
        }),
        switchCase(
          not((newPolicy) =>
            isDeepEqual(currentPolicy.bindings)(newPolicy.bindings)
          ),
          pipe(
            tap((newPolicy) => {
              logger.debug(`updating iam policy`);
              logger.debug(tos(currentPolicy));
              logger.debug(`new policy:`);
              logger.debug(tos(newPolicy));
            }),
            (policy) => axios.post(":setIamPolicy", { policy }),
            tap((xx) => {
              logger.debug("iam policy updated");
            })
          ),
          tap(() => {
            console.log(`Iam policy already up to date`);
          })
        )
      )()
  )();
};

export const iamPolicyRemove = ({
  accessToken,
  projectId,
  serviceAccountName,
}) => {
  const axios = createAxiosIam({ projectId, accessToken });
  const memberToRemove = MemberServiceAccount({
    serviceAccountName,
    projectId,
  });

  console.log(`Removing Iam binding for member ${memberToRemove} `);

  return pipe(
    tap(() => {
      logger.debug("getting iam policy");
    }),
    () => axios.post(":getIamPolicy"),
    get("data"),
    (currentPolicy) =>
      pipe(
        tap(() => {
          logger.debug("iamPolicyRemove ");
        }),
        () => ({
          etag: currentPolicy.etag,
          bindings: bindingsRemove({
            currentBindings: currentPolicy.bindings,
            memberToRemove,
          }),
        }),
        switchCase(
          not((newPolicy) =>
            isDeepEqual(currentPolicy.bindings)(newPolicy.bindings)
          ),
          pipe(
            tap((newPolicy) => {
              logger.debug(`updating iam policy`);
              logger.debug(tos(currentPolicy));
              logger.debug(`new policy:`);
              logger.debug(tos(newPolicy));
            }),
            (policy) => axios.post(":setIamPolicy", { policy }),
            tap((xx) => {
              logger.debug("iam policy updated");
            })
          ),
          tap(() => {
            console.log(`Iam policy already up to date`);
          })
        )
      )()
  )();
};
