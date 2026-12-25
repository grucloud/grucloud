# @grucloud/cidr

Computes the addresses of the subnets in a network. GruCloud keeps the place of a subnet in its VPC rather than its address, so that the same code can be deployed in another VPC.

```js
import {
  cidrContains,
  cidrSubnetV4,
  cidrsToNetworkNumber,
  cidrsToNewBits,
} from "@grucloud/cidr";

const cidrs = { vpcCidr: "10.1.0.0/16", subnetCidr: "10.1.2.0/24" };

cidrContains(cidrs); // true: a VPC may have other address ranges
cidrsToNewBits(cidrs); // 8, from /16 to /24
cidrsToNetworkNumber(cidrs); // 2, after 10.1.0.0/24 and 10.1.1.0/24

cidrSubnetV4({ cidr: "10.9.0.0/16", newBits: 8, networkNumber: 2 }); // "10.9.2.0/24"
```

`cidrSubnetV4` is `cidrsubnet` of Terraform. It fails when the subnet does not fit in the network.

For IPv6, AWS gives a `/56` to a VPC and a `/64` to a subnet, so two digits give the place of a subnet:

```js
import { cidrSubnetV6, cidrToSubnetPrefixV6 } from "@grucloud/cidr";

cidrToSubnetPrefixV6("2600:1f18:26dd:feaa::/64"); // "aa"
cidrSubnetV6({ subnetPrefix: "aa" })("2600:1f18:4e1:3b00::/56"); // "2600:1f18:4e1:3baa::/64"
```

`ipToInt32("10.0.0.1")` gives `167772161`, and `ipDotFromInt32` does the opposite. These two do not check their input.
