import assert from "node:assert";
import { createPrivateKey, createPublicKey } from "node:crypto";
import { readFile } from "node:fs/promises";
import {
  all,
  callProp,
  get,
  identity,
  switchCase,
  objOf,
  isIn,
  pipe,
  tap,
  tryCatch,
} from "riocuru";
import { retryCall } from "../Retry.js";

const readIdentity = pipe(
  readFile,
  createPrivateKey,
  all({ privateKey: identity, publicKey: createPublicKey })
);

// Only retry the connection. A command may already have changed remote state.
export const deploymentSsh =
  (client) =>
  ({
    hostname,
    username,
    keyFile,
    password,
    agent,
    retryCount = 40,
    port = process.env.SSH_PORT,
    hostFingerprint = process.env.SSH_HOST_FINGERPRINT,
    run = () => true,
  }) =>
    pipe(
      () => ({ keyFile, password, agent }),
      tap(() => {
        assert(hostname, "Missing SSH hostname");
        assert(hostFingerprint, "Missing SSH_HOST_FINGERPRINT");
        assert(keyFile ?? password ?? agent, "Missing SSH credentials");
      }),
      switchCase(
        get("keyFile"),
        pipe(get("keyFile"), readIdentity, objOf("identity")),
        get("agent"),
        () => ({ agent }),
        () => ({ password })
      ),
      (auth) => ({
        name: `ssh ${hostname}`,
        fn: pipe(
          () => ({ hostname, username, port, hostFingerprint, ...auth }),
          client
        ),
        shouldRetryOnException: pipe(
          get("error.code"),
          isIn([
            "ECONNREFUSED",
            "ECONNRESET",
            "EHOSTUNREACH",
            "ENETUNREACH",
            "ETIMEDOUT",
          ])
        ),
        config: { retryCount, retryDelay: 5000 },
      }),
      retryCall,
      tryCatch(run, undefined, callProp("close"))
    )();
