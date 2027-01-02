// What the dashboards of S3 Storage Lens cost
// https://aws.amazon.com/s3/pricing
import { get, or, switchCase } from "riocuru";

const isEnabled = (name) =>
  get(`StorageLensConfiguration.AccountLevel.${name}.IsEnabled`);

// The advanced metrics bill the number of objects.
// cost: cost.costOf(storageLensItems)
export const storageLensItems = switchCase(
  or(
    isEnabled("ActivityMetrics"),
    isEnabled("AdvancedCostOptimizationMetrics"),
    isEnabled("AdvancedDataProtectionMetrics"),
    isEnabled("DetailedStatusCodesMetrics")
  ),
  [{ name: "objects", hour: ["Unknown"] }],
  []
);
