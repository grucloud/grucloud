---
id: SecurityGroup
title: Security Group
---

Provides a Security Group:

```js
exports.createResources = () => [
  {
    type: "NetworkSecurityGroup",
    group: "Network",
    properties: () => ({
      name: "security-group",
      properties: {
        securityRules: [
          {
            name: "SSH",
            properties: {
              access: "Allow",
              direction: "Inbound",
              protocol: "Tcp",
              destinationPortRange: "22",
              destinationAddressPrefix: "*",
              sourcePortRange: "*",
              sourceAddressPrefix: "*",
              priority: 1000,
            },
          },
          {
            name: "ICMP",
            properties: {
              access: "Allow",
              direction: "Inbound",
              protocol: "Icmp",
              destinationAddressPrefix: "*",
              destinationPortRange: "*",
              sourceAddressPrefix: "*",
              sourcePortRange: "*",
              priority: 1001,
            },
          },
        ],
      },
    }),
    dependencies: () => ({ resourceGroup: "resource-group" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/azure/Compute/vm/resources.js)

### Properties

- [all properties](https://docs.microsoft.com/en-us/rest/api/virtualnetwork/networksecuritygroups/createorupdate#request-body)

### Dependencies

- [ResourceGroup](../Resources/ResourceGroup.md)

### Used By

- [NetworkInterface](./NetworkInterface.md)
