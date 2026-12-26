# RDS Stateless Aurora Postgres

The purpose of this example is to deploy a stateless aurora postgres database.

```sh
gc tree
```

![resources-mindmap](./artifacts/resources-mindmap.svg)

```sh
gc graph
```

![diagram-target.svg](./artifacts/diagram-target.svg)

## SSH deployment check

This example links to a sibling checkout of [@grucloud/ssh](https://github.com/grucloud/ssh) at `../ssh` relative to the GruCloud repository. Install its dependencies first.

Use the generated `kp-postgres-stateless.pem` key for the bastion. The hook installs and starts Docker with sudo, pulls PostgreSQL and runs `select 1` using the cluster credentials.

Set `SSH_HOST_FINGERPRINT` to the server’s trusted Ed25519 fingerprint (`SHA256:…`) to enable the hook. Obtain it from the VM console with `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`. Run `gc run --onDeployed` after provisioning, or set the fingerprint before applying changes. The default SSH port is 22. Override it with `SSH_PORT`.
