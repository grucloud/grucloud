---
id: Firewall
title: Firewall
---

Manages a [Firewall](https://cloud.google.com/vpc/docs/firewalls)

Allow ingress traffic from anywhere to SSH and HTTP/HTTPS:

```js
exports.createResources = () => [
  {
    type: "Firewall",
    group: "compute",
    properties: () => ({
      name: `firewall-22-80-433-${stage}`,
      allowed: [
        {
          IPProtocol: "tcp",
          ports: ["22", "80", "433"],
        },
      ],
    }),
  },
];
```

Allow ping from anywhere:

```js
exports.createResources = () => [
  {
    type: "Firewall",
    group: "compute",
    properties: () => ({
      name: `firewall-icmp-${stage}`,
      allowed: [
        {
          IPProtocol: "icmp",
        },
      ],
    }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm)
- [full example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/firewalls/insert)

### Dependencies

- [Network](./Network.md)
