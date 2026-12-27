import assert from "node:assert";
import { applyTo, pipe, tap } from "riocuru";
import { send } from "@grucloud/provider-aws/awsClients.js";
import { credentialsOf } from "@grucloud/provider-aws/createProjectAws.js";
import { execCommand } from "@grucloud/core/cli/providers/createProjectCommon.js";

export const getContactInformation = pipe(
  tap(({ profile }) => {
    assert(profile);
  }),
  ({ profile }) =>
    pipe(
      {
        textStart: "Get the contact information of the account",
        textEnd: ({ result }) =>
          `Full name: ${result.ContactInformation.FullName}`,
      },
      execCommand,
      applyTo(() =>
        send({
          service: "ACCOUNT",
          action: "GetContactInformation",
          credentials: credentialsOf(profile),
        })
      )
    )
);
