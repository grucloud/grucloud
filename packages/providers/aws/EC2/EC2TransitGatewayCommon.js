import assert from "node:assert";
import {
  all,
  append,
  callProp,
  find,
  get,
  isEmpty,
  map,
  not,
  or,
  pipe,
  prepend,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

export const findDependenciesTransitGateway = ({ live }) => ({
  type: "TransitGateway",
  group: "EC2",
  ids: [live.TransitGatewayId],
});

const TgwAttachmentDependencies = [
  "TransitGatewayVpcAttachment",
  "TransitGatewayVpnAttachment",
  "TransitGatewayPeeringAttachment",
  "TransitGatewayAttachment",
];

export const findDependenciesTgwAttachment = ({ live, lives, config }) =>
  pipe(
    () => TgwAttachmentDependencies,
    map((type) =>
      pipe(
        () => live,
        get("TransitGatewayAttachmentId"),
        lives.getById({
          type,
          group: "EC2",
          providerName: config.providerName,
        }),
        get("id"),
        unless(isEmpty, (id) => ({ type, group: "EC2", ids: [id] }))
      )()
    ),
    find(not(isEmpty))
  )();

const findNameById =
  ({ lives, config }) =>
  ({ type, id }) =>
    pipe(
      id,
      lives.getById({
        type,
        group: "EC2",
        providerName: config.providerName,
      }),
      get("name")
    );

// AWS links each new attachment to the default route table by itself. The attachment is not known
// while it is being created, or when gc does not support its type: its id is used instead.
const findNameAttachment = (context) => (id) =>
  pipe(
    TgwAttachmentDependencies,
    map((type) => ({ type, id })),
    map(findNameById(context)),
    find(not(isEmpty)),
    when(isEmpty, () => id)
  );

const findNameRouteTable = (context) => (id) =>
  pipe(
    { type: "TransitGatewayRouteTable", id },
    findNameById(context),
    when(isEmpty, () => id)
  );

export const findNameRouteTableArm =
  ({ prefix }) =>
  (context) =>
    pipe(
      all([
        () => prefix,
        pipe(get("TransitGatewayAttachmentId"), findNameAttachment(context)),
        pipe(get("TransitGatewayRouteTableId"), findNameRouteTable(context)),
      ]),
      callProp("join", "::")
    );

export const inferNameRouteTableArm =
  ({ prefix }) =>
  ({
    dependenciesSpec: {
      transitGatewayVpcAttachment,
      transitGatewayVpnAttachment,
      transitGatewayPeeringAttachment,
      transitGatewayAttachment,
      transitGatewayRouteTable,
    },
  }) =>
  () =>
    pipe(
      tap(() => {
        assert(
          or(
            transitGatewayVpcAttachment,
            transitGatewayVpnAttachment,
            transitGatewayPeeringAttachment,
            transitGatewayAttachment
          )()
        );
        assert(transitGatewayRouteTable);
      }),
      switchCase(
        () => transitGatewayVpcAttachment,
        () => transitGatewayVpcAttachment,
        () => transitGatewayVpnAttachment,
        () => transitGatewayVpnAttachment,
        () => transitGatewayPeeringAttachment,
        () => transitGatewayPeeringAttachment,
        () => transitGatewayAttachment,
        () => transitGatewayAttachment,
        () => {
          assert(false, "inferNameRouteTableArm");
        }
      ),
      prepend(`${prefix}::`),
      append(`::${transitGatewayRouteTable}`)
    )();

export const transitGatewayAttachmentDependencies = {
  transitGatewayVpcAttachment: {
    type: "TransitGatewayVpcAttachment",
    group: "EC2",
    parent: true,
  },
  transitGatewayVpnAttachment: {
    type: "TransitGatewayVpnAttachment",
    group: "EC2",
    parent: true,
  },
  transitGatewayPeeringAttachment: {
    type: "TransitGatewayPeeringAttachment",
    group: "EC2",
    parent: true,
  },
  transitGatewayAttachment: {
    type: "TransitGatewayAttachment",
    group: "EC2",
    parent: true,
  },
};
