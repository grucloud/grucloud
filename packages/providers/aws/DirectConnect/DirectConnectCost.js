// What the ports cost, even when no data goes through them
// https://aws.amazon.com/directconnect/pricing
import { applyTo, eq, get, pipe, size, switchCase } from "riocuru";

// AWS bills a port once it is active, or 90 days after its letter of authorization: one which is
// deleted before is free.
// https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
const portItem = ({ billingMode = "PayAsYouGo", bandwidth, quantity }) => ({
  name: bandwidth,
  hour: ["Port", billingMode, bandwidth],
  quantity,
  minimumSeconds: 0,
});

export const connectionItems = (connection) => [portItem(connection)];

const countConnections = pipe(
  get("dependencies"),
  applyTo(),
  get("connections"),
  size
);

// numberOfConnections also counts the connections in the infrastructure code, which have their own
// cost: the other ones are created with the LAG.
const toCreated =
  (context) =>
  ({ numberOfConnections = NaN }) =>
    Math.max(0, numberOfConnections - countConnections(context));

// cost: (context) => pipe(context, cost.costOf(lagItems(context)))
export const lagItems = (context) => (lag) =>
  pipe(
    lag,
    toCreated(context),
    switchCase(eq(0), [], (quantity) => [
      portItem({ ...lag, bandwidth: lag.connectionsBandwidth, quantity }),
    ])
  );

export const virtualInterfaceItems = switchCase(
  get("enableSiteLink"),
  [{ name: "SiteLink", hour: ["SiteLink"] }],
  []
);
