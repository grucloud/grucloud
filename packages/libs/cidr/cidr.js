import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  get,
  gte,
  lt,
  map,
  not,
  pipe,
  reduce,
  tap,
} from "riocuru";

// The sizes go up to 2 ** 32: they are computed with * and /, because << and >> are limited to 32 bits.

// "10.0.0.1" => 167772161
export const ipToInt32 = pipe(
  callProp("split", "."),
  reduce((acc, value) => acc * 256 + Number(value), 0)
);

const OCTET_SIZES = [2 ** 24, 2 ** 16, 2 ** 8, 1];

// 167772161 => "10.0.0.1"
export const ipDotFromInt32 = (ip) =>
  pipe(
    OCTET_SIZES,
    map((octetSize) => Math.floor(ip / octetSize) % 256),
    callProp("join", ".")
  );

const OCTET = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)";
const CIDR_V4 = new RegExp(`^(${OCTET}(?:\\.${OCTET}){3})/(3[0-2]|[12]?\\d)$`);

const matchCidr = (regex) => (cidr) =>
  pipe(
    cidr,
    callProp("match", regex),
    tap((found) => assert(found, `${cidr} is not a valid CIDR`))
  );

const sizeOf = (prefixLength) => 2 ** (32 - prefixLength);

// "10.0.1.5/24" => { start: the number of 10.0.1.0, prefixLength: 24 }
const parseV4 = pipe(
  matchCidr(CIDR_V4),
  all({
    ip: pipe(get(1), ipToInt32),
    prefixLength: pipe(get(2), Number),
  }),
  ({ ip, prefixLength }) => ({
    start: ip - (ip % sizeOf(prefixLength)),
    prefixLength,
  })
);

const parseBoth = all({
  vpc: pipe(get("vpcCidr"), parseV4),
  subnet: pipe(get("subnetCidr"), parseV4),
});

// Whether a subnet is inside this range: a VPC may have several ones
export const cidrContains = pipe(
  parseBoth,
  and(
    gte(get("subnet.prefixLength"), get("vpc.prefixLength")),
    gte(get("subnet.start"), get("vpc.start")),
    lt(get("subnet.start"), ({ vpc }) => vpc.start + sizeOf(vpc.prefixLength))
  )
);

// How many bits a subnet adds to the prefix of its VPC
export const cidrsToNewBits = pipe(
  parseBoth,
  ({ vpc, subnet }) => subnet.prefixLength - vpc.prefixLength
);

// The place of a subnet in its VPC, among the subnets of the same size
export const cidrsToNetworkNumber = pipe(parseBoth, ({ vpc, subnet }) =>
  Math.floor(
    (subnet.start % sizeOf(vpc.prefixLength)) / sizeOf(subnet.prefixLength)
  )
);

const isNewBits = and(
  pipe(get("newBits"), Number.isInteger),
  gte(get("newBits"), 0),
  gte(({ prefixLength, newBits }) => 32 - prefixLength - newBits, 0)
);

const isNetworkNumber = and(
  pipe(get("networkNumber"), Number.isInteger),
  gte(get("networkNumber"), 0),
  lt(get("networkNumber"), ({ newBits }) => 2 ** newBits)
);

const checkSubnet = tap.if(not(and(isNewBits, isNetworkNumber)), (params) =>
  assert.fail(`no such subnet: ${JSON.stringify(params)}`)
);

// Like cidrsubnet of Terraform: https://www.terraform.io/language/functions/cidrsubnet
export const cidrSubnetV4 = pipe(
  assign({ vpc: pipe(get("cidr"), parseV4) }),
  assign({ prefixLength: get("vpc.prefixLength") }),
  checkSubnet,
  ({ vpc, newBits, networkNumber }) => ({
    prefixLength: vpc.prefixLength + newBits,
    ip: vpc.start + networkNumber * sizeOf(vpc.prefixLength + newBits),
  }),
  ({ ip, prefixLength }) => `${ipDotFromInt32(ip)}/${prefixLength}`
);

// AWS gives a /56 to a VPC and a /64 to a subnet: only the first four groups are not 0.
// The last ones of these may be missing when they are 0.
const CIDR_V6 =
  /^([\da-f]{1,4})(?::([\da-f]{1,4}))?(?::([\da-f]{1,4}))?(?::([\da-f]{1,4}))?::\/(\d+)$/;

const fromHex = (text = "0") => Number.parseInt(text, 16);

// "2600:1f18:26dd:fe00::/56" => { groups: [0x2600, 0x1f18, 0x26dd, 0xfe00], prefixLength: "56" }
const parseV6 = pipe(
  matchCidr(CIDR_V6),
  all({
    groups: pipe(
      callProp("slice", 1, 5),
      map((group) => fromHex(group))
    ),
    prefixLength: get(5),
  })
);

// "2600:1f18:26dd:feaa::/64" => "aa", the place of a subnet in its VPC
export const cidrToSubnetPrefixV6 = pipe(
  parseV6,
  ({ groups }) => groups[3] % 256,
  callProp("toString", 16),
  callProp("padStart", 2, "0")
);

const checkSubnetPrefix = (subnetPrefix) =>
  assert.match(subnetPrefix, /^[\da-f]{2}$/, "subnetPrefix needs 2 digits");

const checkVpcV6 = ({ prefixLength }) =>
  assert.equal(prefixLength, "56", "the CIDR of the VPC must be a /56");

const toCidrV6 = pipe(
  map(callProp("toString", 16)),
  callProp("join", ":"),
  // 2600:1f18:0:0:: is written 2600:1f18::
  callProp("replace", /(?::0)+$/, ""),
  append("::/64")
);

// cidrSubnetV6({ subnetPrefix: "aa" })("2600:1f18:26dd:fe00::/56") => "2600:1f18:26dd:feaa::/64"
export const cidrSubnetV6 = ({ subnetPrefix }) =>
  pipe(
    tap(() => checkSubnetPrefix(subnetPrefix)),
    parseV6,
    tap(checkVpcV6),
    ({ groups: [first, second, third, last] }) => [
      first,
      second,
      third,
      last - (last % 256) + fromHex(subnetPrefix),
    ],
    toCidrV6
  );
