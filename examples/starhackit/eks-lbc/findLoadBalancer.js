import { and, eq, find, get, pipe, some } from "riocuru";

export const findLoadBalancer = (clusterName) =>
  pipe(
    get("resources"),
    find(
      pipe(
        get("live.Tags", []),
        some(
          and(
            eq(get("Key"), "elbv2.k8s.aws/cluster"),
            eq(get("Value"), clusterName)
          )
        )
      )
    )
  );
