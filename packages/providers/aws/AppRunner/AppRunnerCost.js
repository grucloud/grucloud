// What a service costs when it has no request: the memory of its provisioned instances. AWS only bills the vCPUs when
// there are requests.
// https://aws.amazon.com/apprunner/pricing
import { all, and, eq, get, not, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";
import { parseTaskSize } from "../AwsTaskSize.js";

const SECONDS_PER_MONTH = 730 * 3600;

const toMinSize = pipe(
  dependencyProperties("autoScalingConfiguration"),
  get("MinSize", 1)
);

const toGigabytes = pipe(
  get("InstanceConfiguration.Memory", "2048"),
  parseTaskSize
);

const memoryItem = (context) => (service) => ({
  name: "memory",
  hour: ["AppRunnerMemory"],
  quantity: toGigabytes(service) * toMinSize(context),
  minimumSeconds: 1,
});

// The monthly fee is the same for one deployment.
const deploymentItem = () => ({
  name: "automatic deployments",
  month: ["AppRunnerDeployment"],
  minimumSeconds: SECONDS_PER_MONTH,
});

// They are enabled by default, except for a public image.
const isPublicImage = eq(
  get("SourceConfiguration.ImageRepository.ImageRepositoryType"),
  "ECR_PUBLIC"
);

const hasDeployments = and(
  get("SourceConfiguration.AutoDeploymentsEnabled", true),
  not(isPublicImage)
);

// cost: cost.costWith(serviceItems)
export const serviceItems = (context) =>
  switchCase(
    hasDeployments,
    all([memoryItem(context), deploymentItem]),
    all([memoryItem(context)])
  );
