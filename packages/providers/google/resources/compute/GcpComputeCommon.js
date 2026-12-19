export const GCP_COMPUTE_BASE_URL = "https://www.googleapis.com/compute/v1";

import { eq, find, get, pipe, tap } from "riocuru";

export const findDependenciesNetwork = ({ live, lives, providerName }) => ({
  type: "Network",
  group: "compute",
  ids: pipe(
    () => live,
    get("network"),
    (network) =>
      pipe(
        lives.getByType({ type: "Network", group: "compute", providerName }),
        find(eq(get("live.selfLink"), network)),
        get("id")
      )(),
    (id) => [id]
  )(),
});
