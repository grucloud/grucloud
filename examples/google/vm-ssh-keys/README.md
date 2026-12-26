# Gcp VM SSH keys

The purpose of this example is to deploy a virtual machine with can be accessed with a local SSH keypair.

## Dependency Graph

```sh
gc graph
```

![GraphTarget](artifacts/diagram-target.svg)

## SSH deployment check

This example links to a sibling checkout of [@grucloud/ssh](https://github.com/grucloud/ssh) at `../ssh` relative to the GruCloud repository. Install its dependencies first.

Load the private key matching the Ubuntu user’s instance metadata into the agent identified by `SSH_AUTH_SOCK`.

Set `SSH_HOST_FINGERPRINT` to the server’s trusted Ed25519 fingerprint (`SHA256:…`) to enable the hook. Obtain it from the VM console with `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`. Run `gc run --onDeployed` after provisioning, or set the fingerprint before applying changes. The default SSH port is 22. Override it with `SSH_PORT`.
