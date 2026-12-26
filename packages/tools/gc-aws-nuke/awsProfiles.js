import {
  all,
  and,
  callProp,
  eq,
  filter,
  filterOut,
  findIndex,
  get,
  lt,
  identity,
  isEmpty,
  map,
  not,
  pipe,
  size,
  switchCase,
  tap,
} from "riocuru";
import { promptOrExit } from "@grucloud/core/cli/providers/createProjectCommon.js";
import {
  displayTable,
  isWorking,
  listProfiles,
} from "@grucloud/core/cli/providers/awsProfiles.js";
import { checkWithSpinner } from "@grucloud/provider-aws/awsProfiles.js";

const DEFAULT_PROFILE = "default";

const NO_PROFILE =
  "There are no AWS profiles, create one with: aws configure --profile my-profile";

export const displayProfiles = pipe(
  listProfiles,
  switchCase(
    isEmpty,
    tap(() => console.log(NO_PROFILE)),
    pipe(checkWithSpinner, displayTable)
  )
);

const toChoice = ({ profile, account, user, name }) => ({
  title: profile,
  description: pipe(
    [account, name, user],
    filterOut(isEmpty),
    callProp("join", " ")
  ),
  value: profile,
});

const initialChoice = pipe(
  findIndex(eq(get("value"), DEFAULT_PROFILE)),
  (index) => Math.max(index, 0)
);

const askProfile = pipe(
  map(toChoice),
  all({
    type: "select",
    message: "Select the AWS account to destroy resources from",
    choices: identity,
    initial: initialChoice,
    limit: 40,
  }),
  promptOrExit
);

const rejectNoneWorking = () =>
  Promise.reject(
    Error("no AWS profile works, use --profile <name> to enter new keys")
  );

// Shows the profiles, and asks for one of those which work
const chooseProfile = pipe(
  checkWithSpinner,
  displayTable,
  filter(isWorking),
  switchCase(isEmpty, rejectNoneWorking, askProfile)
);

const isTerminal = and(
  () => process.stdin.isTTY,
  () => process.stdout.isTTY
);

// The profile of the command line, or the one chosen by the user.
// Without a terminal, or without a choice to make, it is the default one.
export const selectProfile = ({ profile, isInteractive = isTerminal }) =>
  pipe(
    profile,
    switchCase(
      not(isEmpty),
      identity,
      isInteractive,
      pipe(
        listProfiles,
        switchCase(pipe(size, lt(1)), chooseProfile, DEFAULT_PROFILE)
      ),
      DEFAULT_PROFILE
    )
  );
