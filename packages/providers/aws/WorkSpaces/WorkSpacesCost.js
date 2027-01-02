// What a WorkSpace costs per month: its bundle, its volumes, and its system
// https://aws.amazon.com/workspaces-family/workspaces/pricing
import {
  and,
  find,
  get,
  gt,
  gte,
  not,
  or,
  pipe,
  startsWith,
  switchCase,
} from "riocuru";

// AWS only prorates the first month, from the launch to the end of the month: one which is created
// on the first day is billed for the whole month.
const MINIMUM = { minimumSeconds: 730 * 3600 };

// The Windows desktops need the licenses of the customer.
const SYSTEMS = [
  { pattern: /^WINDOWS_SERVER/, system: "Windows" },
  { pattern: /^WINDOWS_\d/, system: "WindowsBYOL" },
  { pattern: /^AMAZON_LINUX/, system: "AmazonLinux" },
  { pattern: /^UBUNTU/, system: "Ubuntu" },
  { pattern: /^RHEL/, system: "RedHat" },
  { pattern: /^ROCKY/, system: "Rocky" },
];

// Without a name, only the bundle knows the system: a Windows one is supposed.
const toSystem = ({ OperatingSystemName = "WINDOWS_SERVER" }) =>
  pipe(
    SYSTEMS,
    find(({ pattern }) => pattern.test(OperatingSystemName)),
    get("system")
  );

// The volumes of the public bundles in GB
const VOLUMES = {
  VALUE: { root: 80, user: 10 },
  STANDARD: { root: 80, user: 50 },
  PERFORMANCE: { root: 80, user: 100 },
  POWER: { root: 175, user: 100 },
  POWERPRO: { root: 175, user: 100 },
  GENERALPURPOSE_4XLARGE: { root: 175, user: 100 },
  GENERALPURPOSE_8XLARGE: { root: 175, user: 100 },
};

// The biggest volumes in the price of a bundle, except the graphics ones
const BIGGEST = { root: 175, user: 100 };

const toVolumes = ({ ComputeTypeName, RootVolumeSizeGib, UserVolumeSizeGib }) =>
  pipe(VOLUMES, get([ComputeTypeName], {}), ({ root, user }) => ({
    root: RootVolumeSizeGib ?? root,
    user: UserVolumeSizeGib ?? user,
  }));

const isGraphics = pipe(get("ComputeTypeName", ""), startsWith("GRAPHICS"));

const workspaceItem = ({ properties, root, user }) => ({
  name: "workspace",
  month: [
    "Workspace",
    toSystem(properties),
    properties.RunningMode,
    properties.ComputeTypeName,
    `${root}-${user}`,
  ],
  ...MINIMUM,
});

const biggerItems = ({ properties, root, user }) => [
  workspaceItem({ properties, ...BIGGEST }),
  {
    name: "volumes",
    month: ["Volume"],
    quantity: root + user - BIGGEST.root - BIGGEST.user,
    ...MINIMUM,
  },
];

// AWS only accepts the volumes of the bundles, or both of them from the biggest ones:
// https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html
const isBigger = and(
  not(pipe(get("properties"), isGraphics)),
  gte(get("root"), BIGGEST.root),
  gte(get("user"), BIGGEST.user),
  or(gt(get("root"), BIGGEST.root), gt(get("user"), BIGGEST.user))
);

export const workspaceItems = pipe(
  get("WorkspaceProperties", {}),
  (properties) => ({ properties, ...toVolumes(properties) }),
  switchCase(isBigger, biggerItems, (workspace) => [workspaceItem(workspace)])
);
