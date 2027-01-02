// What the services cost, without their traffic
// https://aws.amazon.com/vpc/lattice/pricing

// cost: cost.costOf(serviceItems)
export const serviceItems = () => [
  { name: "service", hour: ["VpcLatticeService"] },
];
