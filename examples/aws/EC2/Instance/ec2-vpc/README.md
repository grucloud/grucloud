# EC2 - VPC

The purpose of this example is to deploy an EC2 instance attached to an elastic public IP address, inside a VPC, secured by firewall rules with a security group.

```sh
gc tree
```

![resources-mindmap](./artifacts/resources-mindmap.svg)

```sh
gc graph
```

![diagram-target.svg](./artifacts/diagram-target.svg)

# Workflow

Here are the steps to deploy, destroy and document this infrastructure:

![gc-example-workflow](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-example-workflow.svg)

## SSH deployment check

This example links to a sibling checkout of [@grucloud/ssh](https://github.com/grucloud/ssh) at `../ssh` relative to the GruCloud repository. Install its dependencies first.

Use the generated `kp-ec2-vpc.pem` key for `ec2-user`.

Set `SSH_HOST_FINGERPRINT` to the server’s trusted Ed25519 fingerprint (`SHA256:…`) to enable the hook. Obtain it from the VM console with `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`. Run `gc run --onDeployed` after provisioning, or set the fingerprint before applying changes. The default SSH port is 22. Override it with `SSH_PORT`.
