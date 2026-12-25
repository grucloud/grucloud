---
id: GlobalForwardingRule
title: Global Forwarding Rule
---

Provides [global forwarding rule](https://console.cloud.google.com/net-services/loadbalancing/frontends/list) needed by the HTTPS load balancer

```js
const bucketName = "mybucketname";

exports.createResources = () => [
  {
    type: "SslCertificate",
    group: "compute",
    properties: () => ({
      name: "ssl-certificate",
      managed: {
        domains: ["mydomain.com"],
      },
    }),
  },
  {
    type: "Bucket",
    group: "storage",
    properties: () => ({ name: bucketName }),
  },
  {
    type: "BackendBucket",
    group: "compute",
    properties: () => ({ name: "backend-bucket", bucketName }),
  },
  {
    type: "UrlMap",
    group: "compute",
    properties: () => ({ name: "url-map" }),
    dependencies: () => ({ backendBucket: "backend-bucket" }),
  },
  {
    type: "TargetHttpsProxy",
    group: "compute",
    properties: () => ({ name: "https-target-proxy" }),
    dependencies: () => ({
      sslCertificate: "ssl-certificate",
      urlMap: "url-map",
    }),
  },
  {
    type: "GlobalForwardingRule",
    group: "compute",
    properties: () => ({ name: "global-forwarding-rule" }),
    dependencies: () => ({ httpsTargetProxy: "https-target-proxy" }),
  },
];
```

### Examples

- [Https Website](https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https)

![website-https/artifacts/diagram-target.svg](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/storage/website-https/artifacts/diagram-target.svg)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/globalForwardingRules/insert)

## Dependencies

- [HttpsTargetProxy](./HttpsTargetProxy.md)

## List

List all Global Forwarding Rules with the **GlobalForwardingRule** type

```sh
gc l -t GlobalForwardingRule
```

```txt
✓ google
  ✓ Initialising
  ✓ Listing 5/5
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalForwardingRule from google                                             │
├────────────────────────┬────────────────────────────────────────────────┬──────┤
│ Name                   │ Data                                           │ Our  │
├────────────────────────┼────────────────────────────────────────────────┼──────┤
│ global-forwarding-rule │ id: 953550543260874208                         │ Yes  │
│                        │ creationTimestamp: 2021-06-30T03:44:31.211-07… │      │
│                        │ name: global-forwarding-rule                   │      │
│                        │ description: Managed By GruCloud               │      │
│                        │ IPAddress: 34.149.122.91                       │      │
│                        │ IPProtocol: TCP                                │      │
│                        │ portRange: 443-443                             │      │
│                        │ target: https://www.googleapis.com/compute/v1… │      │
│                        │ selfLink: https://www.googleapis.com/compute/… │      │
│                        │ loadBalancingScheme: EXTERNAL                  │      │
│                        │ networkTier: PREMIUM                           │      │
│                        │ labelFingerprint: 42WmSpB8rSM=                 │      │
│                        │ fingerprint: 3GGsVKhNuO4=                      │      │
│                        │ kind: compute#forwardingRule                   │      │
│                        │                                                │      │
└────────────────────────┴────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ GlobalForwardingR… │ global-forwarding-rule                                   │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command "gc l -t GlobalForwardingRule" executed in 4s
```
