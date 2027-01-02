// What the dashboards of S3 Storage Lens cost
// https://aws.amazon.com/s3/pricing
import { get, includes, or, pipe, switchCase } from "riocuru";

// The advanced metrics, of the account or of its buckets. The export to CloudWatch is not in AccountLevel.
const hasAdvancedMetrics = pipe(
  get("AccountLevel", {}),
  JSON.stringify,
  includes('"IsEnabled":true')
);

// AWS bills the number of objects.
// cost: cost.costOf(storageLensItems)
export const storageLensItems = switchCase(
  or(hasAdvancedMetrics, get("AccountLevel.StorageLensGroupLevel")),
  [{ name: "objects", hour: ["Unknown"] }],
  []
);
