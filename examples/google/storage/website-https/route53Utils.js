import assert from "node:assert";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  find,
  get,
  isEmpty,
  not,
  pipe,
  tap,
} from "riocuru";

const buildChangeCreate = pipe(
  ({ bucketName, IPAddress, resourceRecord }) => ({
    Comment: "delete current, create new",
    Changes: filter(not(isEmpty))([
      ...(resourceRecord
        ? [
            {
              Action: "DELETE",
              ResourceRecordSet: resourceRecord,
            },
          ]
        : []),
      {
        Action: "CREATE",
        ResourceRecordSet: {
          Name: bucketName,
          Type: "A",
          TTL: 300,
          ResourceRecords: [{ Value: IPAddress }],
        },
      },
    ]),
  }),
  JSON.stringify,
  tap((command) => {
    assert(command);
  })
);

const buildChangeDelete = pipe(
  tap(({ resourceRecord }) => {
    //assert(resourceRecord);
  }),

  ({ resourceRecord }) => ({
    Comment: "delete current",
    Changes: [
      {
        Action: "DELETE",
        ResourceRecordSet: resourceRecord,
      },
    ],
  }),
  JSON.stringify,
  tap((command) => {
    assert(command);
  })
);

const execute = promisify(execFile);

const route53 = (args) =>
  execute("aws", ["route53", ...args], { maxBuffer: 20 * 1024 * 1024 });

const query = pipe(route53, get("stdout"), JSON.parse);

const resourceRecordFind = ({ hostedZoneId, name, type }) =>
  pipe(
    ["list-resource-record-sets", "--hosted-zone-id", hostedZoneId],
    query,
    get("ResourceRecordSets"),
    find(and(eq(get("Name"), name), eq(get("Type"), type)))
  );

const findHostedZoneId = ({ hostedZoneName }) =>
  pipe(
    ["list-hosted-zones-by-name", "--dns-name", hostedZoneName],
    query,
    get("HostedZones[0].Id", ""),
    callProp("replace", "/hostedzone/", "")
  );

const awsRoute53ChangeResourceRecordSets = ({ hostedZoneId, changeBatch }) =>
  route53([
    "change-resource-record-sets",
    "--hosted-zone-id",
    hostedZoneId,
    "--change-batch",
    changeBatch,
  ]);

export const dnsEntryAdd = ({ config, globalForwardingRule }) =>
  pipe(
    tap((command) => {
      assert(true);
    }),
    all({
      IPAddress: pipe(
        () => globalForwardingRule,
        get("IPAddress"),
        tap.if(isEmpty, () => {
          throw Error("cannot get load balancer IPAddress");
        })
      ),
      hostedZoneId: pipe(
        () => findHostedZoneId(config),
        tap.if(isEmpty, () => {
          throw Error("cannot get hostedZoneId");
        })
      ),
    }),
    assign({
      resourceRecord: pipe(({ hostedZoneId }) =>
        resourceRecordFind({
          hostedZoneId,
          type: "A",
          name: `${config.bucketName}.`,
        })
      ),
    }),
    tap(({ IPAddress, hostedZoneId, resourceRecord }) =>
      awsRoute53ChangeResourceRecordSets({
        hostedZoneId,
        changeBatch: buildChangeCreate({
          bucketName: config.bucketName,
          IPAddress,
          resourceRecord,
        }),
      })
    )
  )();

export const dnsEntryRemove = ({ config }) =>
  pipe(
    assign({
      hostedZoneId: pipe(
        () => findHostedZoneId(config),
        tap.if(isEmpty, () => {
          throw Error("cannot get hostedZoneId");
        })
      ),
    }),
    assign({
      resourceRecord: pipe(({ hostedZoneId }) =>
        resourceRecordFind({
          hostedZoneId,
          type: "A",
          name: `${config.bucketName}.`,
        })
      ),
    }),
    tap(({ hostedZoneId, resourceRecord }) =>
      pipe(
        () => resourceRecord,
        tap.if(not(isEmpty), () =>
          awsRoute53ChangeResourceRecordSets({
            hostedZoneId,
            changeBatch: buildChangeDelete({
              resourceRecord,
            }),
          })
        )
      )
    )
  )({});
