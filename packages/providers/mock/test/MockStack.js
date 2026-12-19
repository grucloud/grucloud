import { MockProvider } from "../MockProvider.js";
import config from "./config.js";

export const createResources = () => [
  { type: "Ip", group: "Compute", name: "myip" },
  {
    type: "Volume",
    group: "Compute",
    name: "volume1",
    properties: () => ({
      size: 20_000_000_000,
    }),
  },
  {
    group: "Compute",
    type: "SecurityGroup",
    name: "sg",
    properties: () => ({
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
      ],
    }),
  },
  {
    group: "Compute",
    type: "Server",
    name: "web-server",
    dependencies: () => ({
      volume: "volume1",
      securityGroups: ["sg"],
      ip: "myip",
    }),
    properties: () => ({
      diskSizeGb: "20",
      machineType: "e2-micro",
    }),
  },
];

export const createStack = ({ name = "mock", createProvider }) => {
  return {
    provider: createProvider(MockProvider, {
      name,
      createResources,
      config,
    }),
  };
};
