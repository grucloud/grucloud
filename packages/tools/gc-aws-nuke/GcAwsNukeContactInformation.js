import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsExecCommand } from "@grucloud/core/cli/providers/createProjectAws.js";

export const getContactInformation = pipe([
  tap(({ profile }) => {
    assert(profile);
  }),
  ({ profile }) => `account get-contact-information --profile ${profile}`,
  awsExecCommand({
    textEnd: pipe([
      ({ textStart, result }) =>
        `${textStart}\nFull name: ${result.ContactInformation.FullName}`,
    ]),
  }),
]);
