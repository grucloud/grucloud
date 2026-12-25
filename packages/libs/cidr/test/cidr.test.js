import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  cidrContains,
  cidrSubnetV4,
  cidrSubnetV6,
  cidrToSubnetPrefixV6,
  cidrsToNetworkNumber,
  cidrsToNewBits,
  ipDotFromInt32,
  ipToInt32,
} from "../cidr.js";

const ips = [
  ["0.0.0.0", 0],
  ["10.0.0.1", 167772161],
  ["192.168.1.0", 3232235776],
  ["255.255.255.255", 4294967295],
];

describe("ip", () => {
  pipe(
    ips,
    forEach(([ip, number]) =>
      it(ip, () => {
        assert.equal(ipToInt32(ip), number);
        assert.equal(ipDotFromInt32(number), ip);
      })
    )
  );
});

const subnetsV4 = [
  ["10.1.2.0/24", 4, 15, "10.1.2.240/28"],
  ["172.16.0.0/12", 4, 2, "172.18.0.0/16"],
  ["192.168.0.0/16", 8, 255, "192.168.255.0/24"],
  ["10.0.0.0/16", 0, 0, "10.0.0.0/16"],
  ["10.0.0.0/30", 2, 3, "10.0.0.3/32"],
  ["0.0.0.0/0", 1, 1, "128.0.0.0/1"],
];

describe("IPv4 subnets", () => {
  pipe(
    subnetsV4,
    forEach(([cidr, newBits, networkNumber, subnetCidr]) =>
      it(`${subnetCidr} in ${cidr}`, () => {
        assert.equal(
          cidrSubnetV4({ cidr, newBits, networkNumber }),
          subnetCidr
        );
        assert.equal(cidrsToNewBits({ vpcCidr: cidr, subnetCidr }), newBits);
        assert.equal(
          cidrsToNetworkNumber({ vpcCidr: cidr, subnetCidr }),
          networkNumber
        );
      })
    )
  );

  it("the address may be inside of the network", () => {
    assert.equal(
      cidrSubnetV4({ cidr: "10.0.3.7/16", newBits: 8, networkNumber: 1 }),
      "10.0.1.0/24"
    );
  });
});

const contained = [
  ["10.42.0.0/16", "10.42.0.0/24", true],
  ["10.42.0.0/16", "10.42.255.0/24", true],
  ["10.42.0.0/16", "10.42.0.0/16", true],
  ["10.42.0.0/16", "10.0.0.0/8", false],
  ["10.42.0.0/16", "10.41.255.0/24", false],
  ["10.42.0.0/16", "10.43.0.0/24", false],
  ["10.42.0.0/16", "100.64.10.0/24", false],
];

describe("IPv4 ranges", () => {
  pipe(
    contained,
    forEach(([vpcCidr, subnetCidr, expected]) =>
      it(`${subnetCidr} in ${vpcCidr}: ${expected}`, () => {
        assert.equal(cidrContains({ vpcCidr, subnetCidr }), expected);
      })
    )
  );
});

const wrongSubnets = [
  { newBits: 17, networkNumber: 0 },
  { newBits: -1, networkNumber: 0 },
  { newBits: 1.5, networkNumber: 0 },
  { newBits: 8, networkNumber: 256 },
  { newBits: 8, networkNumber: -1 },
  { newBits: 8 },
];

const wrongCidrs = [
  "",
  "10.0.0.0",
  "10.0.0/8",
  "10.0.0.256/24",
  "010.0.0.0/8",
  "10.0.0.0/33",
  "10.0.0.0/24 ",
  "2600::/56",
];

describe("IPv4 errors", () => {
  pipe(
    wrongSubnets,
    forEach((params) =>
      it(JSON.stringify(params), () => {
        assert.throws(
          () => cidrSubnetV4({ cidr: "10.0.0.0/16", ...params }),
          /no such subnet/
        );
      })
    )
  );

  pipe(
    wrongCidrs,
    forEach((cidr) =>
      it(`"${cidr}"`, () => {
        assert.throws(
          () => cidrSubnetV4({ cidr, newBits: 0, networkNumber: 0 }),
          /is not a valid CIDR/
        );
      })
    )
  );
});

const subnetsV6 = [
  ["2600:1f18:26dd:fe00::/56", "aa", "2600:1f18:26dd:feaa::/64"],
  ["2600:1f18:26dd:e00::/56", "05", "2600:1f18:26dd:e05::/64"],
  ["2600:1f18:26dd:e00::/56", "00", "2600:1f18:26dd:e00::/64"],
  // The fourth group is 0.
  ["2600:1f18:26dd::/56", "05", "2600:1f18:26dd:5::/64"],
  ["2600:1f18:26dd::/56", "00", "2600:1f18:26dd::/64"],
  ["2600:1f18::/56", "10", "2600:1f18:0:10::/64"],
  ["2600::/56", "00", "2600::/64"],
];

describe("IPv6 subnets", () => {
  pipe(
    subnetsV6,
    forEach(([cidr, subnetPrefix, subnetCidr]) =>
      it(`${subnetCidr} in ${cidr}`, () => {
        assert.equal(cidrSubnetV6({ subnetPrefix })(cidr), subnetCidr);
        assert.equal(cidrToSubnetPrefixV6(subnetCidr), subnetPrefix);
      })
    )
  );
});

const wrongV6 = [
  ["aa", "2600:1f18:26dd:fe00::/52", /must be a \/56/],
  ["aa", "10.0.0.0/16", /is not a valid CIDR/],
  ["1aa", "2600:1f18:26dd:fe00::/56", /needs 2 digits/],
  [":5", "2600:1f18:26dd:fe00::/56", /needs 2 digits/],
];

describe("IPv6 errors", () => {
  pipe(
    wrongV6,
    forEach(([subnetPrefix, cidr, message]) =>
      it(`${subnetPrefix} in ${cidr}`, () => {
        assert.throws(() => cidrSubnetV6({ subnetPrefix })(cidr), message);
      })
    )
  );
});
