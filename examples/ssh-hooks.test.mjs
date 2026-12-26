import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { createRequire } from "node:module";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { deploymentSsh } from "../packages/core/utils/deploymentSsh.js";

const require = createRequire(import.meta.url);
const ec2 = "./aws/EC2/Instance/ec2-vpc/hook.js";
const { testServer } = createRequire(new URL(ec2, import.meta.url))(
  "@grucloud/ssh/test-server"
);
const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

const setup = async (t, username, exec) => {
  const dir = mkdtempSync(join(tmpdir(), "gc-ssh-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const keyFile = join(dir, "key.pem");
  writeFileSync(keyFile, privateKey.export({ format: "pem", type: "pkcs1" }), {
    mode: 0o600,
  });
  const server = await testServer({ username, authorizedKey: publicKey, exec });
  t.after(() => server.close());
  const { port, hostFingerprint, hostname, password } = server.options;
  process.env.SSH_PORT = String(port);
  process.env.SSH_HOST_FINGERPRINT = hostFingerprint;
  return { keyFile, hostname, password, dir };
};

test("EC2 authenticates with RSA and refuses an unexpected host", async (t) => {
  const { hostname, keyFile } = await setup(t, "ec2-user");
  const live = { PublicIpAddress: hostname };
  const provider = {
    listLives: () => ({
      results: [{ groupType: "EC2::Instance", resources: [{ live }] }],
    }),
  };
  const { init, actions } = require(ec2)({ provider, keyFile }).onDeployed;
  const payload = await init();
  assert.equal(await actions[0].command(payload), true);
  process.env.SSH_HOST_FINGERPRINT = "SHA256:wrong";
  await assert.rejects(actions[0].command(payload), /host|trust/i);
});

test("RDS executes the four commands in order with escaped credentials", async (t) => {
  const commands = [];
  const { hostname, keyFile } = await setup(t, "ec2-user", (command) => {
    commands.push(command);
    return { stdout: "ok" };
  });
  process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USERNAME = "demo";
  process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USER_PASSWORD = "p'@ss";
  const provider = {
    resources: () => ({
      RDS: {
        DBCluster: {
          "cluster-postgres-stateless": {
            getLive: () => ({ Endpoint: "db.example" }),
          },
        },
      },
      EC2: {
        Instance: {
          bastion: { getLive: () => ({ PublicIpAddress: hostname }) },
        },
      },
    }),
  };
  const { init, actions } = require("./aws/RDS/postgres-stateless/hook.js")({
    provider,
    keyFile,
  }).onDeployed;
  await actions[0].command(await init());
  assert.deepEqual(commands, [
    "sudo yum -y install docker",
    "sudo service docker start",
    "sudo docker pull postgres",
    `sudo docker run --rm postgres psql 'postgres://demo:p%27%40ss@db.example' -c "select 1"`,
  ]);
});

test("Azure uses the configured password", async (t) => {
  const { hostname, password } = await setup(t, "ops");
  process.env.RG_VM_VM_ADMIN_USERNAME = "ops";
  process.env.RG_VM_VM_ADMIN_PASSWORD = password;
  const { actions } = require("./azure/Compute/vm/hook.js")({}).onDeployed;
  assert.equal(await actions[1].command({ host: hostname }), true);
});

test("Google connects through the configured agent socket", async (t) => {
  const { hostname, dir } = await setup(t, "ubuntu");
  process.env.SSH_AUTH_SOCK = join(dir, "missing-agent");
  const provider = {
    resources: () => ({
      compute: {
        Address: {
          "ip-webserver-ssh-keys": { getLive: () => ({ address: hostname }) },
        },
      },
    }),
  };
  const { actions, init } = require("./google/vm-ssh-keys/hook.js")({
    provider,
  }).onDeployed;
  await assert.rejects(actions[0].command(await init()), /missing-agent/);
});

test("command failure closes the session without replay", async () => {
  const events = [];
  const ssh = deploymentSsh(() => {
    events.push("open");
    return { close: () => events.push("close") };
  });
  await assert.rejects(
    async () =>
      ssh({
        hostname: "localhost",
        hostFingerprint: "fake",
        agent: "fake",
        run: () => {
          events.push("run");
          throw Error("command failed");
        },
      }),
    /command failed/
  );
  assert.deepEqual(events, ["open", "run", "close"]);
});
