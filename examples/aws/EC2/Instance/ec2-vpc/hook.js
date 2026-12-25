import assert from "node:assert";
import path from "node:path";
import { eq, find, first, get, pipe, tap } from "riocuru";
import ssh2 from "ssh2";
import { readFileSync } from "node:fs";
import { retryCall } from "@grucloud/core/Retry.js";

//TODO keyPairName variable
const readPrivateKey = () =>
  readFileSync(path.resolve(import.meta.dirname, "kp-ec2-vpc.pem"));

const testSsh = ({ host, username = "ec2-user" }) =>
  new Promise((resolve, reject) => {
    const conn = new ssh2.Client();
    conn
      .on("ready", function () {
        //console.log(`ssh to ${host} ok`);
        conn.end();
        resolve();
      })
      .on("error", function (error) {
        //console.log(`cannot ssh to ${host}`, error);
        reject(error);
      })
      .connect({
        host,
        port: 22,
        username,
        //agent: process.env.SSH_AUTH_SOCK,
        privateKey: readPrivateKey(),
      });
  });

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

const hook = ({ provider }) => {
  return {
    onDeployed: {
      init: pipe(
        () => getIpAddress({ provider }),
        (PublicIpAddress) => ({ PublicIpAddress })
      ),
      actions: [
        {
          name: "SSH",
          command: async ({ PublicIpAddress }) => {
            assert(PublicIpAddress);
            await retryCall({
              name: `ssh ${PublicIpAddress}`,
              fn: async () => {
                await testSsh({ host: PublicIpAddress });
                return true;
              },
              shouldRetryOnException: () => true,
              config: { retryCount: 40, retryDelay: 5e3 },
            });
          },
        },
      ],
    },

    onDestroyed: {
      init: async () => {
        return {};
      },
      actions: [],
    },
  };
};

export { hook as default, hook as "module.exports" };
