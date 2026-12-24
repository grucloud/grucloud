---
id: comparison
title: Comparison
---

Let's compare GruCloud with Terraform and the AWS CDK:

|                                            | GruCloud | Terraform | AWS CDK |
| ------------------------------------------ | -------- | --------- | ------- |
| Generate code from existing infrastructure | Yes      | No        | No      |
| General-purpose language                   | Yes      | No        | Yes     |
| Statelessness                              | Yes      | No        | No      |
| Multi-cloud                                | Yes      | Yes       | No      |
| Diagram of existing infrastructure         | Yes      | No        | No      |
| Diagram of target infrastructure           | Yes      | Yes       | No      |
| Debugging                                  | Yes      | No        | Yes     |
| Easy testing                               | Yes      | No        | Yes     |
| Direct calls to the underlying cloud API   | Yes      | Yes       | No      |

# Code generation

Terraform, the CDK and other IaC tools are unidirectional: they deploy, update and destroy infrastructure from code, but they don't generate code from existing infrastructure. Writing infrastructure code requires skilled engineers, which makes it costly and time-consuming.
GruCloud is bidirectional: you can use the cloud provider's web interface or CLI to create or modify the infrastructure, and let GruCloud generate the code on your behalf, saving you time and money.

# General-purpose language

GruCloud infrastructure code is written in JavaScript, the most ubiquitous and easiest programming language out there.

> [Atwood's Law](https://en.wikipedia.org/wiki/Jeff_Atwood#:~:text=In%202007%2C%20Jeff%20Atwood%20made,eventually%20be%20written%20in%20JavaScript.%E2%80%9D): Any application that can be written in JavaScript will eventually be written in JavaScript.

Terraform code is written in a declarative language called HCL. Unfortunately, it has weak or no support for conditionals, loops, off-the-shelf libraries, debugging, testing, and so on: all the things that come for free with a general-purpose language.

# Statelessness

Unlike Terraform and the CDK, GruCloud does not use a "state file" as the source of truth. Instead, the live infrastructure is the source of truth. Using a "state file" causes problems: for instance, secrets are stored in this file, which is a security concern. Moreover, the state file format has changed over time, which has caused issues. GruCloud achieves statelessness by tagging resources and fetching the live infrastructure.

# Multi-cloud

The AWS CDK is only available on AWS, but companies sometimes end up having resources on multiple clouds, for whatever reason. Both GruCloud and Terraform support multiple clouds.

# Diagrams

GruCloud generates three types of diagrams:

- target and live infrastructure diagrams, showing the resources and their dependencies.

![route53 resolver](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/diagram-target.svg)

- a mind map of the target infrastructure, showing only the types of resources involved.

![resource map](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/resources-mindmap.svg)

# Debugging

Because it is written in JavaScript, the infrastructure code can be debugged with, for instance, VS Code. There is no Terraform debugger yet.

![grucloud-debug](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/docs/grucloud-debug.png)

# Easy testing

The deployment and destruction of the infrastructure can easily be tested. All the examples provided are tested, which ensures their quality.

# Direct calls to the underlying cloud API

The AWS CDK does not call the AWS API directly. Instead, it compiles down to CloudFormation templates, which are then uploaded. As a consequence, the AWS CDK inherits all the limitations and issues of CloudFormation. For instance, it is currently impossible to use an [SSM parameter SecureString](https://github.com/aws/aws-cdk/issues/3520). Another drawback of CloudFormation is the lag between the release of a new feature and its support in CloudFormation, which can be weeks or months. For instance, [RDS Aurora V2](https://github.com/aws/aws-cdk/issues/20197) was still not supported by the CDK two months after its release.

Terraform calls the AWS API directly through the AWS Go SDK. However, it has a layer of abstraction between the Terraform parameters and the AWS Go SDK parameters: for instance, the Terraform parameters use snake case, whereas the AWS Go SDK uses Pascal case. As a consequence, every time a new feature is added to the AWS Go SDK, Terraform engineers need to implement the change manually, adding costs for them and delays for their users.

GruCloud removes all of these useless layers: it calls the AWS API directly through the AWS JS SDK, without transforming any parameters. Therefore, when a new feature is released in the AWS SDK, supporting it is straightforward: update the AWS JS SDK, create an example, run the end-to-end test suite, and finally release the new version.
