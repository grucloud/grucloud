// What the modules cost, by the type that their cluster gives
// https://aws.amazon.com/cloudhsm/pricing
import { get, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

// Without the cluster in the infrastructure code, the type is not known.
const toHsmType = pipe(
  dependencyProperties("cluster"),
  switchCase(Boolean, get("HsmType", "hsm2m.medium"), "unknown")
);

// cost: cost.costWith(hsmItems)
export const hsmItems = (context) => () =>
  pipe(context, toHsmType, (hsmType) => [{ name: hsmType, hour: [hsmType] }]);
