import assert from "node:assert";
import { describe, it } from "node:test";
import { all, defaultsDeep, eq, find, forEach, get, pipe } from "riocuru";
import EC2Spec from "../EC2Spec.js";

const spec = pipe(EC2Spec(), find(eq(get("type"), "VpcEndpoint")));

const generateCode = spec.filterLive({
  providerConfig: { region: "us-east-1" },
  lives: [],
});

const createEndpoint = defaultsDeep({
  ServiceName: "com.amazonaws.us-east-1.s3",
});

const createLive = ({ VpcEndpointType, DnsRecordIpType }) =>
  createEndpoint({
    VpcEndpointType,
    IpAddressType: "ipv4",
    DnsOptions: { DnsRecordIpType },
  });

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

// The endpoint on AWS has the value live, and the one of the user the given properties.
const assertHasDiff = ({ VpcEndpointType, live, properties, expected }) =>
  pipe(
    { VpcEndpointType, DnsRecordIpType: live },
    all({
      live: createLive,
      target: pipe(() => ({ VpcEndpointType, ...properties }), createEndpoint),
    }),
    defaultsDeep(spec),
    spec.compare,
    get("hasDataDiff"),
    Boolean,
    assertEqual(expected)
  );

const assertGenerated = ({ VpcEndpointType, live, expected }) =>
  pipe(
    { VpcEndpointType, DnsRecordIpType: live },
    createLive,
    generateCode,
    get("DnsOptions.DnsRecordIpType"),
    assertEqual(expected)
  );

const createTests = ({ byDefault, other }) => [
  {
    name: "the default value is not in the generated code",
    check: assertGenerated,
    live: byDefault,
    expected: undefined,
  },
  {
    name: "another value is in the generated code",
    check: assertGenerated,
    live: other,
    expected: other,
  },
  {
    name: "a second apply has nothing to update",
    check: assertHasDiff,
    live: byDefault,
    expected: false,
  },
  {
    name: "the change of the user is updated",
    check: assertHasDiff,
    live: byDefault,
    properties: { DnsOptions: { DnsRecordIpType: other } },
    expected: true,
  },
];

const describeType = ({ VpcEndpointType, ...values }) =>
  describe(`EC2VpcEndpoint ${VpcEndpointType}`, () =>
    pipe(
      values,
      createTests,
      forEach(({ name, check, ...params }) =>
        it(name, () => check({ VpcEndpointType, ...params }))
      )
    ));

pipe(
  [
    { VpcEndpointType: "Gateway", byDefault: "service-defined", other: "ipv4" },
    {
      VpcEndpointType: "Interface",
      byDefault: "ipv4",
      other: "service-defined",
    },
  ],
  forEach(describeType)
);
