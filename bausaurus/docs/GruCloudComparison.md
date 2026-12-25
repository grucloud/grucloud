---
id: comparison
title: Comparison
---

Let's compare GruCloud with Terraform and the AWS CDK:

|                                            | GruCloud | Terraform | AWS CDK |
| ------------------------------------------ | -------- | --------- | ------- |
| Generate code from existing infrastructure | Yes      | Partial   | Partial |
| General-purpose language                   | Yes      | No        | Yes     |
| Statelessness                              | Yes      | No        | No      |
| Multi-cloud                                | Yes      | Yes       | No      |
| Diagram of existing infrastructure         | Yes      | No        | No      |
| Diagram of target infrastructure           | Yes      | Yes       | No      |
| Debugging                                  | Yes      | No        | Limited |
| Easy testing                               | Yes      | Limited   | Limited |
| Direct calls to the underlying cloud API   | Yes      | Yes       | No      |

# Code generation

Writing infrastructure code requires skilled engineers, which makes it costly and time-consuming.

GruCloud is bidirectional: you can use the cloud provider's web interface or CLI to create or modify the infrastructure, and let GruCloud generate the code on your behalf, saving you time and money.

Terraform and the CDK were designed to go from code to infrastructure. Both can now generate code from existing resources, mainly to import them into a project:

- Terraform can [generate the configuration](https://developer.hashicorp.com/terraform/language/import/generating-configuration) of the resources to import, a feature which is still experimental. The resources are listed one by one, or found with [queries](https://developer.hashicorp.com/terraform/language/import/bulk) that you write for each type of resource.
- The CDK has the [cdk migrate](https://docs.aws.amazon.com/cdk/v2/guide/migrate.html) command, which is in preview. It creates a new CDK app made of low-level (L1) constructs only.

# General-purpose language

GruCloud infrastructure code is written in JavaScript, the most ubiquitous and easiest programming language out there.

> [Atwood's Law](https://en.wikipedia.org/wiki/Jeff_Atwood#:~:text=In%202007%2C%20Jeff%20Atwood%20made,eventually%20be%20written%20in%20JavaScript.%E2%80%9D): Any application that can be written in JavaScript will eventually be written in JavaScript.

Terraform code is written in a declarative language called HCL. It has its own syntax for conditionals and loops, and its own testing framework, which have to be learned. It cannot use off-the-shelf libraries, debuggers and test frameworks: all the things that come for free with a general-purpose language.

# Statelessness

GruCloud does not store any state: the live infrastructure is the source of truth. It achieves this by tagging resources and fetching the live infrastructure.

Terraform records the resources it manages in a "state file", which has to be stored, shared and protected. By default, this file contains the secrets of the configuration [in plain text](https://developer.hashicorp.com/terraform/language/manage-sensitive-data). Recent versions can leave them out, with ephemeral values and write-only arguments.

The CDK has no state file of its own, but it relies on CloudFormation, which keeps the state of each stack on AWS.

# Multi-cloud

The AWS CDK is only available on AWS, but companies sometimes end up having resources on multiple clouds, for whatever reason. Both GruCloud and Terraform support multiple clouds.

# Diagrams

GruCloud generates three types of diagrams:

- target and live infrastructure diagrams, showing the resources and their dependencies.

![route53 resolver](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/diagram-target.svg)

- a mind map of the target infrastructure, showing only the types of resources involved.

![resource map](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/resources-mindmap.svg)

# Debugging

Because it is written in JavaScript, the infrastructure code can be debugged with, for instance, VS Code. Terraform has [detailed logs](https://developer.hashicorp.com/terraform/internals/debugging), but no official debugger to step through the configuration. With the CDK, a debugger can step through the code which generates the CloudFormation template, but not through the deployment, which CloudFormation runs on AWS.

![grucloud-debug](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/docs/grucloud-debug.png)

# Easy testing

The deployment and destruction of the infrastructure can easily be tested. All the examples provided are tested, which ensures their quality.

Testing is more limited with the other tools:

- Terraform has had a [built-in test command](https://developer.hashicorp.com/terraform/language/tests) since version 1.6, but the tests are written in HCL, with its own framework.
- The CDK works with [popular frameworks](https://docs.aws.amazon.com/cdk/v2/guide/testing.html) such as Jest or Pytest, but these tests usually check the generated CloudFormation template, not the deployed infrastructure.

# Direct calls to the underlying cloud API

The AWS CDK does not call the AWS API directly. Instead, it compiles down to CloudFormation templates, which are then uploaded. As a consequence, the AWS CDK inherits all the limitations and issues of CloudFormation. For instance, CloudFormation [cannot create](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ssm-parameter.html) an SSM parameter of type SecureString. Another drawback is the lag between the release of a new feature and its support in the CDK. For instance, Aurora Serverless v2 was [released in April 2022](https://aws.amazon.com/about-aws/whats-new/2022/04/amazon-aurora-serverless-v2/), but the [request to support it in the CDK](https://github.com/aws/aws-cdk/issues/20197) was only closed in May 2023.

Terraform calls the AWS API directly through the AWS Go SDK. However, it has a layer of abstraction between the Terraform parameters and the AWS Go SDK parameters: for instance, the Terraform parameters use snake case, whereas the AWS Go SDK uses Pascal case. As a consequence, every time a new feature is added to the AWS Go SDK, the engineers of the main AWS provider need to implement the change manually, adding costs for them and delays for their users. HashiCorp also maintains a [second AWS provider](https://github.com/hashicorp/terraform-provider-awscc), based on the AWS Cloud Control API, but it only covers a subset of the resources supported by CloudFormation.

GruCloud removes all of these useless layers: it calls the AWS API directly through the AWS JS SDK, without transforming any parameters. Therefore, when a new feature is released in the AWS SDK, supporting it is straightforward: update the AWS JS SDK, create an example, run the end-to-end test suite, and finally release the new version.
