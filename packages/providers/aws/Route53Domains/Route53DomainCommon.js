import { createEndpoint } from "../AwsCommon.js";

export const createRoute53Domains = () =>
  createEndpoint({
    packageName: "route-53-domains",
    entryPoint: "Route53Domains",
    regionForce: "us-east-1",
  });
