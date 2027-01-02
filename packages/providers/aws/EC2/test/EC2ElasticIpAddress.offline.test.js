import path from "node:path";
import assert from "node:assert";
import { describe, it } from "node:test";
import { assign, pipe, tap } from "riocuru";
import { createLives } from "@grucloud/core/Lives.js";
import { createCost } from "../../AwsCost.js";
import { EC2ElasticIpAddress } from "../EC2ElasticIpAddress.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const { getList, managedByOther, cannotBeDeleted } = EC2ElasticIpAddress({
  cost,
});

const config = {
  providerName: "aws",
  partition: "aws",
  region: "us-east-1",
  accountId: () => "123456789012",
};

const address = { AllocationId: "eipalloc-1", NetworkInterfaceId: "eni-1" };

// The network load balancer, with the addresses chosen by the user
const createLoadBalancer = (LoadBalancerAddresses) =>
  pipe(
    createLives(),
    tap(({ addResources }) =>
      addResources({
        groupType: "ElasticLoadBalancingV2::LoadBalancer",
        resources: [
          {
            id: "my-lb",
            name: "my-lb",
            providerName: "aws",
            live: { AvailabilityZones: [{ LoadBalancerAddresses }] },
          },
        ],
      })
    )
  );

// Lists the address, attached to a network interface with the given description
const listAddress = ({ address, Description, chosen = [] }) =>
  pipe(
    address,
    getList.decorate({
      lives: {},
      config,
      endpoint: () => ({
        describeNetworkInterfaces: pipe(
          tap((params) => {
            assert.deepEqual(params, {
              Filters: [{ Name: "network-interface-id", Values: ["eni-1"] }],
            });
          }),
          () => ({ NetworkInterfaces: [{ Description }] })
        ),
      }),
    }),
    assign({
      isManagedByOther: managedByOther({
        lives: createLoadBalancer(chosen),
        config,
      }),
      isNotDeletable: cannotBeDeleted({
        lives: createLoadBalancer(chosen),
        config,
      }),
    })
  );

const assertManagedByOther = (expected) =>
  tap(({ isManagedByOther, isNotDeletable }) => {
    assert.equal(isManagedByOther, expected);
    // gc-aws-nuke destroys the resources managed by other, unless they cannot be deleted
    assert.equal(isNotDeletable, expected);
  });

describe("EC2ElasticIpAddress", () => {
  it("the address of an application load balancer is managed by other", () =>
    pipe(
      { address, Description: "ELB app/my-lb/50dc6c495c0c9188" },
      listAddress,
      assertManagedByOther(true)
    ));

  it("the address of a publicly accessible database is managed by other", () =>
    pipe(
      { address, Description: "RDSNetworkInterface" },
      listAddress,
      assertManagedByOther(true)
    ));

  it("the address of a NAT gateway is not", () =>
    pipe(
      { address, Description: "Interface for NAT Gateway nat-1" },
      listAddress,
      assertManagedByOther(false)
    ));

  it("the address allocated by AWS for a network load balancer is", () =>
    pipe(
      { address, Description: "ELB net/my-lb/50dc6c495c0c9188" },
      listAddress,
      assertManagedByOther(true)
    ));

  it("the address chosen by the user for a network load balancer is not", () =>
    pipe(
      {
        address,
        Description: "ELB net/my-lb/50dc6c495c0c9188",
        chosen: [{ AllocationId: "eipalloc-1" }],
      },
      listAddress,
      assertManagedByOther(false)
    ));

  it("the address allocated by AWS is, next to one chosen by the user", () =>
    pipe(
      {
        address,
        Description: "ELB net/my-lb/50dc6c495c0c9188",
        chosen: [{ AllocationId: "eipalloc-2" }],
      },
      listAddress,
      assertManagedByOther(true)
    ));

  it("a tagged address of a network load balancer is not", () =>
    pipe(
      {
        address: { ...address, Tags: [{ Key: "Name", Value: "myip" }] },
        Description: "ELB net/my-lb/50dc6c495c0c9188",
      },
      listAddress,
      assertManagedByOther(false)
    ));

  it("an address without a network interface is not", () =>
    pipe(
      { address: { AllocationId: "eipalloc-1" } },
      listAddress,
      assertManagedByOther(false),
      tap(({ Arn }) => {
        assert.equal(
          Arn,
          "arn:aws:ec2:us-east-1:123456789012:eip-allocation/eipalloc-1"
        );
      })
    ));
});
