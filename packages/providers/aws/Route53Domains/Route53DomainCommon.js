import { createEndpoint } from "../AwsCommon.js";

export const createRoute53Domains = () =>
  createEndpoint("route-53-domains", "Route53Domains", "us-east-1");
