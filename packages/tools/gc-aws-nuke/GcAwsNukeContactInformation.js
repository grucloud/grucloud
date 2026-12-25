import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsExecCommand } from "@grucloud/core/cli/providers/createProjectAws.js";

export const getContactInformation = pipe(
  tap(({ profile }) => {
    assert(profile);
  }),
  ({ profile }) => `account get-contact-information --profile ${profile}`,
  awsExecCommand({
    textEnd: pipe(
      ({ textStart, result }) =>
        `${textStart}\nFull name: ${result.ContactInformation.FullName}`
    ),
  })
);
