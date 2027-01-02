---
id: Price
title: gc price
---

The **price** command displays what all the resources of the infrastructure code cost per month, deployed or not. It sends no request and needs no credentials: the prices come with the provider.

```sh
gc price
```

```txt
┌──────────────────────────────────────────────────────────────────────┐
│ Cost of all the resources for provider aws                           │
├──────────────────────────────────────────────────────────────────────┤
│ Free: EC2::InternetGateway, EC2::KeyPair, EC2::Subnet, EC2::Vpc      │
├───────────────────────────────────────────────────┬──────────────────┤
│ EC2::ElasticIpAddress myip                        │ $3.65/month      │
├───────────────────────────────────────────────────┼──────────────────┤
│ EC2::Volume volume                                │ $0.25/month      │
├───────────────────────────────────────────────────┼──────────────────┤
│ TOTAL                                             │ $3.90/month      │
├───────────────────────────────────────────────────┴──────────────────┤
│ Without the traffic, the requests, the free tier and the taxes       │
└──────────────────────────────────────────────────────────────────────┘
```

The total leaves out the resources listed under "Unknown price". Only some AWS resources have a price for now, in us-east-1.

[gc plan](./Plan.md) displays the same table for the resources left to deploy.

## JSON output

Write the costs to a file as well:

```sh
gc price --json price.json
```

For each provider, `result.results` has the `total` per month in USD, and its `resources` with their `cost`:

```json
{
  "providerName": "aws",
  "resources": [
    {
      "resource": { "groupType": "EC2::Volume", "name": "volume" },
      "cost": [{ "name": "volume", "monthly": 0.25 }]
    }
  ],
  "total": 0.25
}
```

A free resource has an empty `cost`. A resource with an unknown price has no `cost`, or a `monthly` which is `null`.

## Command options

```sh
gc help price
```

```txt
Usage: gc price [options]

Display what all the resources cost per month, without any request

Options:
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
```
