import assert from "node:assert";
import path from "node:path";
import { eq, find, first, get, pipe, tap } from "riocuru";
import { client } from "@grucloud/ssh";
import { deploymentSsh } from "@grucloud/core/utils/deploymentSsh.js";

const ssh = deploymentSsh(client);

const getIpAddress = ({ provider }) =>
  pipe(
    () => ({ options: { types: ["EC2::Instance"] } }),
    provider.listLives,
    get("results"),
    find(eq(get("groupType"), "EC2::Instance")),
    get("resources"),
    first,
    get("live.PublicIpAddress"),
    tap((PublicIpAddress) => {
      assert(PublicIpAddress);
    })
  )();

const hook = ({
  provider,
  keyFile = path.join(import.meta.dirname, "kp-ec2-vpc.pem"),
}) => ({
  onDeployed: {
    init: pipe(
      () => getIpAddress({ provider }),
      (PublicIpAddress) => ({ PublicIpAddress })
    ),
    actions: [
      {
        name: "SSH",
        command: ({ PublicIpAddress }) =>
          ssh({ hostname: PublicIpAddress, username: "ec2-user", keyFile }),
      },
    ],
  },
});
export { hook as default, hook as "module.exports" };
