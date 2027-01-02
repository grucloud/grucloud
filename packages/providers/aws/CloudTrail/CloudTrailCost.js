// What the trails cost
// https://aws.amazon.com/cloudtrail/pricing
import { get, isNotEmpty, or, pipe, some, switchCase } from "riocuru";

const hasDataEvents = pipe(
  get("EventSelectors", []),
  some(pipe(get("DataResources", []), isNotEmpty))
);

// The first copy of the management events is free, not the data events.
// cost: cost.costOf(trailItems)
export const trailItems = switchCase(
  or(hasDataEvents, pipe(get("AdvancedEventSelectors", []), isNotEmpty)),
  [{ name: "data events", hour: ["Unknown"] }],
  []
);
