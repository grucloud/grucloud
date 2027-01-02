// What the collections cost at least: half an OCU for the indexing and for the search, twice with the standby replicas
// https://aws.amazon.com/opensearch-service/pricing
import { eq, get, pipe, switchCase } from "riocuru";

const toOcus = switchCase(eq(get("standbyReplicas"), "DISABLED"), 0.5, 1);

const classicItems = pipe(toOcus, (quantity) => [
  { name: "indexing", hour: ["Indexing"], quantity, minimumSeconds: 1 },
  { name: "search", hour: ["Search"], quantity, minimumSeconds: 1 },
]);

// The capacity of the others is the one of their group.
export const collectionItems = switchCase(
  get("collectionGroupName"),
  [{ name: "collection group", hour: ["CollectionGroup"] }],
  classicItems
);
