// What the reserved queues cost: the other ones only pay the minutes which are converted
// https://aws.amazon.com/mediaconvert/pricing
import { all, eq, get, switchCase } from "riocuru";

// The commitment is for 12 months
const COMMITMENT_SECONDS = 12 * 730 * 3600;

const slotItem = ({
  ReservationPlanSettings: { ReservedSlots = NaN } = {},
}) => ({
  name: "reserved slots",
  month: ["MediaConvertReservedSlot"],
  quantity: ReservedSlots,
  minimumSeconds: COMMITMENT_SECONDS,
});

// cost: cost.costOf(queueItems)
export const queueItems = switchCase(
  eq(get("PricingPlan"), "RESERVED"),
  all([slotItem]),
  []
);
