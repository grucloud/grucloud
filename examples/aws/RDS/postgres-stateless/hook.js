import path from "node:path";
import assert from "node:assert";
import { all, pipe, map, get, tap } from "riocuru";
import { client } from "@grucloud/ssh";
import { deploymentSsh } from "@grucloud/core/utils/deploymentSsh.js";
const ssh = deploymentSsh(client);

const credential = (value) => {
  assert(value, "Missing database credentials");
  return encodeURIComponent(value).replaceAll("'", "%27");
};

const checkDatabase =
  (endpoint) =>
  ({ exec }) => {
    assert(/^[a-z0-9.-]+$/i.test(endpoint || ""), "Invalid database endpoint");
    const user = credential(
      process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USERNAME ||
        process.env.MASTER_USERNAME
    );
    const password = credential(
      process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USER_PASSWORD ||
        process.env.MASTER_USER_PASSWORD
    );
    return pipe(
      [
        "sudo yum -y install docker",
        "sudo service docker start",
        "sudo docker pull postgres",
        `sudo docker run --rm postgres psql 'postgres://${user}:${password}@${endpoint}' -c "select 1"`,
      ],
      map.series(pipe(exec, get("stdout"), tap(console.log))),
      () => true
    );
  };

const hook = ({
  provider,
  keyFile = path.join(import.meta.dirname, "kp-postgres-stateless.pem"),
}) => ({
  onDeployed: {
    init: pipe(
      () => provider.resources(),
      all({
        dbClusterLive: ({ RDS }) =>
          RDS.DBCluster["cluster-postgres-stateless"].getLive(),
        ec2InstanceLive: ({ EC2 }) => EC2.Instance.bastion.getLive(),
      })
    ),
    actions: [
      {
        name: "postgres",
        command: ({ ec2InstanceLive, dbClusterLive }) =>
          ssh({
            hostname: ec2InstanceLive.PublicIpAddress,
            username: "ec2-user",
            keyFile,
            run: checkDatabase(dbClusterLive.Endpoint),
          }),
      },
    ],
  },
});

export { hook as default, hook as "module.exports" };
