import assert from "assert";
import {
  all,
  append,
  assign,
  callProp,
  eq,
  filter,
  findIndex,
  get,
  gt,
  identity,
  includes,
  isEmpty,
  map,
  pipe,
  prepend,
  size,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import { execCommandShell, myPrompts } from "./createProjectCommon.js";

const gcloudExecCommand =
  ({} = {}) =>
  (command) =>
    pipe(
      () => `gcloud ${command}`,
      execCommandShell({ transform: append(" --format=json --quiet") })
    )();

const isGcloudPresent = pipe(
  () => "version",
  tryCatch(pipe(gcloudExecCommand()), (error) => {
    console.error(
      "The gcloud CLI is not installed.\nVisit https://cloud.google.com/sdk/docs/install to install gcloud\n"
    );
    process.exit(-1);
  })
);

const authLogin = pipe(
  () => "gcloud auth login",
  tryCatch(execCommandShell(), (error) =>
    pipe(
      tap(() => {
        assert(error);
      }),
      () => {
        console.error("not authenticated");
      }
    )()
  )
);

const initialAccountIndex = pipe(
  findIndex(eq(get("status"), "ACTIVE")),
  when(eq(identity, -1), 0)
);

const promptAccount = pipe(
  get("accounts"),
  switchCase(
    gt(size, 1),
    pipe(
      all({
        choices: map(
          all({
            title: get("account"),
            description: get("status"),
            value: get("account"),
          })
        ),
        initial: initialAccountIndex,
      }),
      ({ choices, initial }) => ({
        type: "autocomplete",
        limit: 40,
        name: "account",
        message: "Select the Google account",
        choices,
        initial,
      }),
      myPrompts,
      get("account")
    ),
    undefined
  )
);

const isAuthenticated = pipe(
  () => "auth list",
  tryCatch(
    pipe(
      gcloudExecCommand(),
      when(
        isEmpty,
        pipe(authLogin, () => isAuthenticated())
      )
    ),
    (error) =>
      pipe(() => {
        throw error;
      })()
  )
);

const initialProjectIndex = ({ projectCurrent, choices }) =>
  pipe(
    () => choices,
    findIndex(eq(get("value"), projectCurrent)),
    when(eq(identity, -1), 0)
  )();

const execListProjects = pipe(() => `projects list`, gcloudExecCommand());

const listProjects = tryCatch(execListProjects, pipe(authLogin, execListProjects));

const promptGoogleProjectId = pipe(
  () => `config get-value project`,
  gcloudExecCommand(),
  (projectCurrent) =>
    pipe(
      listProjects,
      filter(eq(get("lifecycleState"), "ACTIVE")),
      map(
        all({
          title: get("projectId"),
          description: get("name"),
          value: get("projectId"),
        })
      ),
      (choices) => ({
        type: "autocomplete",
        limit: 40,
        name: "projectId",
        message: "Select the project Id",
        choices,
        initial: initialProjectIndex({ projectCurrent, choices }),
      }),
      myPrompts,
      get("projectId")
    )()
);

const initialRegionIndex = ({ regionCurrent, regions }) =>
  pipe(
    () => regions,
    findIndex(eq(get("name"), regionCurrent)),
    when(eq(identity, -1), 0)
  )();

const promptRegion = pipe(
  all({
    regionCurrent: pipe(
      () => `config get-value compute/region`,
      gcloudExecCommand(),
      when(isEmpty, undefined)
    ),
    regions: pipe(() => `compute regions list`, gcloudExecCommand()),
  }),
  ({ regionCurrent, regions }) =>
    pipe(
      () => regions,
      map(
        all({
          title: get("name"),
          description: get("description"),
          value: get("name"),
        })
      ),
      (choices) => ({
        type: "autocomplete",
        limit: 40,
        name: "region",
        message: "Select the region",
        choices,
        initial: initialRegionIndex({ regionCurrent, regions }),
      }),
      myPrompts,
      get("region")
    )()
);

const initialZoneIndex = ({ zoneCurrent, zones }) =>
  pipe(
    tap(() => {
      //assert(zoneCurrent);
      assert(zones);
    }),
    () => zones,
    findIndex(eq(get("name"), zoneCurrent)),
    when(eq(identity, -1), 0)
  )();

const promptZone = pipe(
  assign({
    zoneCurrent: pipe(
      () => `config get-value compute/zone`,
      gcloudExecCommand(),
      when(isEmpty, undefined)
    ),
  }),
  assign({
    zones: ({ region }) =>
      pipe(
        () => `compute zones list`,
        gcloudExecCommand(),
        filter(pipe(get("region"), includes(region))),
        callProp("sort", (a, b) => a.name.localeCompare(b.name))
      )(),
  }),
  ({ zoneCurrent, zones }) =>
    pipe(
      () => zones,
      map(
        all({
          title: get("name"),
          description: get("description"),
          value: get("name"),
        })
      ),
      (choices) => ({
        type: "autocomplete",
        limit: 40,
        name: "zone",
        message: "Select the zone",
        choices,
        initial: initialZoneIndex({ zoneCurrent, zones }),
      }),
      myPrompts,
      get("zone")
    )()
);

const createConfig = ({ projectId, projectName }) =>
  pipe(
    tap(() => {
      assert(projectId);
    }),
    () => `module.exports = () => ({\n`,
    append(`  projectId: "${projectId}",\n`),
    append(`  projectName: "${projectName}",\n`),
    append("});")
  )();

export const createProjectGoogle = ({}) =>
  pipe(
    tap(isGcloudPresent),
    assign({ accounts: isAuthenticated }),
    assign({ account: promptAccount }),
    tap.if(
      get("account"),
      pipe(get("account"), prepend("config set account "), gcloudExecCommand())
    ),
    assign({ projectId: promptGoogleProjectId }),
    tap(
      pipe(
        tap(({ projectId }) => {
          assert(projectId);
        }),
        ({ projectId }) => `config set project ${projectId}`,
        gcloudExecCommand()
      )
    ),
    assign({ region: promptRegion }),
    tap(
      pipe(
        tap(({ region }) => {
          assert(region);
        }),
        ({ region }) => `config set compute/region ${region}`,
        gcloudExecCommand()
      )
    ),
    assign({ zone: promptZone }),
    tap(
      pipe(
        tap(({ zone }) => {
          assert(zone);
        }),
        ({ zone }) => `config set compute/zone ${zone}`,
        gcloudExecCommand()
      )
    ),
    assign({ config: createConfig })
  );
