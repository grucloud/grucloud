// docs/GruCloudComparison.md
var frontmatter = {
	"id": "comparison",
	"title": "Comparison"
};
var toc = { "children": [] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="comparison">Comparison</h1>
<p>Let's compare GruCloud with Terraform and the AWS CDK:</p>
<table>
<thead>
<tr>
<th></th>
<th>GruCloud</th>
<th>Terraform</th>
<th>AWS CDK</th>
</tr>
</thead>
<tbody>
<tr>
<td>Generate code from existing infrastructure</td>
<td>Yes</td>
<td>Partial</td>
<td>Partial</td>
</tr>
<tr>
<td>General-purpose language</td>
<td>Yes</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Statelessness</td>
<td>Yes</td>
<td>No</td>
<td>No</td>
</tr>
<tr>
<td>Multi-cloud</td>
<td>Yes</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Diagram of existing infrastructure</td>
<td>Yes</td>
<td>No</td>
<td>No</td>
</tr>
<tr>
<td>Diagram of target infrastructure</td>
<td>Yes</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Debugging</td>
<td>Yes</td>
<td>No</td>
<td>Limited</td>
</tr>
<tr>
<td>Easy testing</td>
<td>Yes</td>
<td>Limited</td>
<td>Limited</td>
</tr>
<tr>
<td>Direct calls to the underlying cloud API</td>
<td>Yes</td>
<td>Yes</td>
<td>No</td>
</tr>
</tbody>
</table>
<h1 id="code-generation">Code generation</h1>
<p>Writing infrastructure code requires skilled engineers, which makes it costly and time-consuming.</p>
<p>GruCloud is bidirectional: you can use the cloud provider's web interface or CLI to create or modify the infrastructure, and let GruCloud generate the code on your behalf, saving you time and money.</p>
<p>Terraform and the CDK were designed to go from code to infrastructure. Both can now generate code from existing resources, mainly to import them into a project:</p>
<ul>
<li>Terraform can <a href="https://developer.hashicorp.com/terraform/language/import/generating-configuration">generate the configuration</a> of the resources to import, a feature which is still experimental. The resources are listed one by one, or found with <a href="https://developer.hashicorp.com/terraform/language/import/bulk">queries</a> that you write for each type of resource.</li>
<li>The CDK has the <a href="https://docs.aws.amazon.com/cdk/v2/guide/migrate.html">cdk migrate</a> command, which is in preview. It creates a new CDK app made of low-level (L1) constructs only.</li>
</ul>
<h1 id="general-purpose-language">General-purpose language</h1>
<p>GruCloud infrastructure code is written in JavaScript, the most ubiquitous and easiest programming language out there.</p>
<blockquote>
<p><a href="https://en.wikipedia.org/wiki/Jeff_Atwood#:~:text=In%202007%2C%20Jeff%20Atwood%20made,eventually%20be%20written%20in%20JavaScript.%E2%80%9D">Atwood's Law</a>: Any application that can be written in JavaScript will eventually be written in JavaScript.</p>
</blockquote>
<p>Terraform code is written in a declarative language called HCL. It has its own syntax for conditionals and loops, and its own testing framework, which have to be learned. It cannot use off-the-shelf libraries, debuggers and test frameworks: all the things that come for free with a general-purpose language.</p>
<h1 id="statelessness">Statelessness</h1>
<p>GruCloud does not store any state: the live infrastructure is the source of truth. It achieves this by tagging resources and fetching the live infrastructure.</p>
<p>Terraform records the resources it manages in a "state file", which has to be stored, shared and protected. By default, this file contains the secrets of the configuration <a href="https://developer.hashicorp.com/terraform/language/manage-sensitive-data">in plain text</a>. Recent versions can leave them out, with ephemeral values and write-only arguments.</p>
<p>The CDK has no state file of its own, but it relies on CloudFormation, which keeps the state of each stack on AWS.</p>
<h1 id="multi-cloud">Multi-cloud</h1>
<p>The AWS CDK is only available on AWS, but companies sometimes end up having resources on multiple clouds, for whatever reason. Both GruCloud and Terraform support multiple clouds.</p>
<h1 id="diagrams">Diagrams</h1>
<p>GruCloud generates three types of diagrams:</p>
<ul>
<li>target and live infrastructure diagrams, showing the resources and their dependencies.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/diagram-target.svg" alt="route53 resolver"></p>
<ul>
<li>a mind map of the target infrastructure, showing only the types of resources involved.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/Route53/vpc-association-authorization/artifacts/resources-mindmap.svg" alt="resource map"></p>
<h1 id="debugging">Debugging</h1>
<p>Because it is written in JavaScript, the infrastructure code can be debugged with, for instance, VS Code. Terraform has <a href="https://developer.hashicorp.com/terraform/internals/debugging">detailed logs</a>, but no official debugger to step through the configuration. With the CDK, a debugger can step through the code which generates the CloudFormation template, but not through the deployment, which CloudFormation runs on AWS.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/docs/grucloud-debug.png" alt="grucloud-debug"></p>
<h1 id="easy-testing">Easy testing</h1>
<p>The deployment and destruction of the infrastructure can easily be tested. All the examples provided are tested, which ensures their quality.</p>
<p>Testing is more limited with the other tools:</p>
<ul>
<li>Terraform has had a <a href="https://developer.hashicorp.com/terraform/language/tests">built-in test command</a> since version 1.6, but the tests are written in HCL, with its own framework.</li>
<li>The CDK works with <a href="https://docs.aws.amazon.com/cdk/v2/guide/testing.html">popular frameworks</a> such as Jest or Pytest, but these tests usually check the generated CloudFormation template, not the deployed infrastructure.</li>
</ul>
<h1 id="direct-calls-to-the-underlying-cloud-api">Direct calls to the underlying cloud API</h1>
<p>The AWS CDK does not call the AWS API directly. Instead, it compiles down to CloudFormation templates, which are then uploaded. As a consequence, the AWS CDK inherits all the limitations and issues of CloudFormation. For instance, CloudFormation <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ssm-parameter.html">cannot create</a> an SSM parameter of type SecureString. Another drawback is the lag between the release of a new feature and its support in the CDK. For instance, Aurora Serverless v2 was <a href="https://aws.amazon.com/about-aws/whats-new/2022/04/amazon-aurora-serverless-v2/">released in April 2022</a>, but the <a href="https://github.com/aws/aws-cdk/issues/20197">request to support it in the CDK</a> was only closed in May 2023.</p>
<p>Terraform calls the AWS API directly through the AWS Go SDK. However, it has a layer of abstraction between the Terraform parameters and the AWS Go SDK parameters: for instance, the Terraform parameters use snake case, whereas the AWS Go SDK uses Pascal case. As a consequence, every time a new feature is added to the AWS Go SDK, the engineers of the main AWS provider need to implement the change manually, adding costs for them and delays for their users. HashiCorp also maintains a <a href="https://github.com/hashicorp/terraform-provider-awscc">second AWS provider</a>, based on the AWS Cloud Control API, but it only covers a subset of the resources supported by CloudFormation.</p>
<p>GruCloud removes all of these useless layers: it calls the AWS API directly through the AWS JS SDK, without transforming any parameters. Therefore, when a new feature is released in the AWS SDK, supporting it is straightforward: update the AWS JS SDK, create an example, run the end-to-end test suite, and finally release the new version.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
