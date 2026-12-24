// docs/Providers/AWS/AwsGettingStartedFromExamples.md
var frontmatter = {};
var toc = { "children": [
	{
		"value": "Requirements",
		"id": "requirements",
		"level": 2,
		"children": [
			{
				"value": "AWS Account",
				"id": "aws-account",
				"level": 3,
				"children": []
			},
			{
				"value": "AWS CLI",
				"id": "aws-cli",
				"level": 3,
				"children": []
			},
			{
				"value": "Access and Secret Key",
				"id": "access-and-secret-key",
				"level": 3,
				"children": []
			},
			{
				"value": "Configure AWS CLI",
				"id": "configure-aws-cli",
				"level": 3,
				"children": []
			},
			{
				"value": "Getting the GruCloud CLI",
				"id": "getting-the-gru-cloud-cli",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Code Architecture",
		"id": "code-architecture",
		"level": 2,
		"children": [
			{
				"value": "Create a new project",
				"id": "create-a-new-project",
				"level": 3,
				"children": []
			},
			{
				"value": "package.json",
				"id": "package-json",
				"level": 3,
				"children": []
			},
			{
				"value": "config.js",
				"id": "config-js",
				"level": 3,
				"children": []
			},
			{
				"value": "resources.js",
				"id": "resources-js",
				"level": 3,
				"children": []
			},
			{
				"value": "iac.js",
				"id": "iac-js",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "GruCloud Workflow",
		"id": "gru-cloud-workflow",
		"level": 2,
		"children": [
			{
				"value": "Info",
				"id": "info",
				"level": 3,
				"children": []
			},
			{
				"value": "Deploy",
				"id": "deploy",
				"level": 3,
				"children": []
			},
			{
				"value": "List",
				"id": "list",
				"level": 3,
				"children": []
			},
			{
				"value": "Update",
				"id": "update",
				"level": 3,
				"children": []
			},
			{
				"value": "Output",
				"id": "output",
				"level": 3,
				"children": []
			},
			{
				"value": "Destroy",
				"id": "destroy",
				"level": 3,
				"children": []
			},
			{
				"value": "Graph",
				"id": "graph",
				"level": 3,
				"children": []
			}
		]
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<p>This tutorial explains the deployment automation of a simple <a href="https://aws.amazon.com/ec2/">AWS EC2 instance</a> with the <a href="https://www.npmjs.com/package/@grucloud/provider-aws">GruCloud AWS provider</a>.</p>
<p>Instead of manually creating, updating, and destroying EC2 instances, the infrastructure will be described as Javascript code. The GruCloud CLI then reads this code, retrieves the lives resources through the AWS API, and decides what needs to be created, updated, or destroyed.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-simple/artifacts/diagram-target.svg" alt="graph-diagram-ec2.svg"></p>
<h2 id="requirements">Requirements</h2>
<p>The following chart explains the AWS requirements:</p>
<ul>
<li>AWS Account</li>
<li>AWS CLI</li>
<li>Access and Secret Key</li>
<li>Configure the AWS CLI</li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/aws-requirements.svg" alt="AWS Requirements"></p>
<h3 id="aws-account">AWS Account</h3>
<p>Ensure access to the <a href="https://console.aws.amazon.com">Amazon Console</a> and create an account if necessary.</p>
<h3 id="aws-cli">AWS CLI</h3>
<p>Ensure the <em>AWS CLI</em> is installed and configured:</p>
<pre><code class="language-sh hljs" data-code="aws --version
" style="position: relative;">aws --version
</code></pre>
<p>If not, visit <a href="https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html">https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html</a></p>
<h3 id="access-and-secret-key">Access and Secret Key</h3>
<p>Visit the <a href="https://console.aws.amazon.com/iam/home#/security_credentials">security credentials</a></p>
<ul>
<li>Click on <strong>Access key (access key ID and secret access key).</strong></li>
<li>Click on the button <strong>Create New Access Key</strong>.</li>
</ul>
<p>Write down the <strong>AWSAccessKeyId</strong> and <strong>AWSSecretKey</strong></p>
<blockquote>
<p>In a further episode, the access and secret key will be obtained from a dedicated IAM user with the correct role and policy.</p>
</blockquote>
<h3 id="configure-aws-cli">Configure AWS CLI</h3>
<p>Configure the account with the previously obtained <strong>AWSAccessKeyId</strong> and <strong>AWSSecretKey</strong>, as well as the region, for instance <code>us-east-1</code></p>
<pre><code data-code="aws configure
" class="hljs" style="position: relative;">aws configure
</code></pre>
<h3 id="getting-the-gru-cloud-cli">Getting the GruCloud CLI</h3>
<p>This chart describes the way to install <strong>gc</strong>, the GruCloud CLI:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/grucloud-cli-install.svg" alt="gc-cli-install"></p>
<p>GruCloud is written in Javascript running on <a href="https://nodejs.org/">Node.js</a>. Check if <code>node</code> is present on your system</p>
<pre><code data-code="node --version
" class="hljs" style="position: relative;">node --version
</code></pre>
<blockquote>
<p>The version must be greater than 14</p>
</blockquote>
<p>Install the <em>GrucCloud</em> command-line utility <strong>gc</strong> with <em>npm</em></p>
<pre><code class="language-sh hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p>Check the current version of <strong>gc</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc --version
" style="position: relative;">gc --version
</code></pre>
<h2 id="code-architecture">Code Architecture</h2>
<p>In this section, we'll create the files needed to describe an infrastructure with GruCloud:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/grucloud-project-files.svg" alt="grucloud-files"></p>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/resources.js">resources.js</a>: creates the resources given a provider.</p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/iac.js">iac.js</a>: exports <em>createStack</em> with provider and resources associated</p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/config.js">config.js</a>: the config function.</p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/package.json">package.json</a>: specifies the npm dependencies and other information.</p>
</li>
</ul>
<blockquote>
<p>The <a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Instance/ec2-simple">source code</a> for this example in on GitHub.</p>
</blockquote>
<h3 id="create-a-new-project">Create a new project</h3>
<p>Create a new directory, for instance <code>ec2-example</code>:</p>
<pre><code class="language-sh hljs" data-code="mkdir ec2-example
cd ec2-example
" style="position: relative;">mkdir ec2-example
cd ec2-example
</code></pre>
<h3 id="package-json">package.json</h3>
<p>Let's create a new <code>package.json</code> with the <code>npm init</code> command:</p>
<pre><code class="language-sh hljs" data-code="npm init
" style="position: relative;">npm init
</code></pre>
<p>Let's install the GruCloud AWS provider called <a href="https://www.npmjs.com/package/@grucloud/provider-aws">@grucloud/provider-aws</a>, as well as the GruCloud core library <code>@grucloud/core</code>.</p>
<pre><code class="language-sh hljs" data-code="npm install @grucloud/core @grucloud/provider-aws
" style="position: relative;">npm install @grucloud/core @grucloud/provider-aws
</code></pre>
<h3 id="config-js">config.js</h3>
<p>The configuration is a Javascript function located in <a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/config.js">config.js</a></p>
<pre><code class="language-js hljs" data-code="// config.js
const pkg = require(&quot;./package.json&quot;);
module.exports = ({ stage }) => ({
  projectName: pkg.name,
});
" style="position: relative;"><span class="hljs-comment">// config.js</span>
<span class="hljs-keyword">const</span> pkg = <span class="hljs-built_in">require</span>(<span class="hljs-string">"./package.json"</span>);
<span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">(<span class="hljs-params">{ stage }</span>) =&gt;</span> ({
  <span class="hljs-attr">projectName</span>: pkg.<span class="hljs-property">name</span>,
});
</code></pre>
<h3 id="resources-js">resources.js</h3>
<p>This file exports the <em>createResources</em> functions</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Instance&quot;,
    group: &quot;EC2&quot;,
    name: &quot;web-server-ec2-example&quot;,
    properties: ({ config }) => ({
      InstanceType: &quot;t2.micro&quot;,
      ImageId: &quot;ami-02e136e904f3da870&quot;,
      Placement: {
        AvailabilityZone: \`\${config.region}a\`,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Instance"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"web-server-ec2-example"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">InstanceType</span>: <span class="hljs-string">"t2.micro"</span>,
      <span class="hljs-title class_">ImageId</span>: <span class="hljs-string">"ami-02e136e904f3da870"</span>,
      <span class="hljs-title class_">Placement</span>: {
        <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
      },
    }),
  },
];
</code></pre>
<h3 id="iac-js">iac.js</h3>
<p>Create a file called <code>iac.js</code> which stands for <em>infrastructure as code</em>.
We'll first import <em>AwsProvider</em> from <a href="https://www.npmjs.com/package/@grucloud/provider-aws">@grucloud/provider-aws</a></p>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-simple/iac.js">iac.js</a> must export the <code>createStack</code> function which returns the provider and the resources.</p>
<p>Then, instantiate <em>AwsProvider</em> by providing the <em>config</em> function.</p>
<pre><code class="language-js hljs" data-code="// iac.js
const { AwsProvider } = require(&quot;@grucloud/provider-aws&quot;);

const { createResources } = require(&quot;./resources&quot;);

exports.createStack = ({ createProvider }) => ({
  provider: createProvider(AwsProvider, {
    createResources,
    config: require(&quot;./config&quot;),
  }),
  hooks: [require(&quot;./hook&quot;)],
});
" style="position: relative;"><span class="hljs-comment">// iac.js</span>
<span class="hljs-keyword">const</span> { <span class="hljs-title class_">AwsProvider</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/provider-aws"</span>);

<span class="hljs-keyword">const</span> { createResources } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"./resources"</span>);

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createStack</span> = <span class="hljs-function">(<span class="hljs-params">{ createProvider }</span>) =&gt;</span> ({
  <span class="hljs-attr">provider</span>: <span class="hljs-title function_">createProvider</span>(<span class="hljs-title class_">AwsProvider</span>, {
    createResources,
    <span class="hljs-attr">config</span>: <span class="hljs-built_in">require</span>(<span class="hljs-string">"./config"</span>),
  }),
  <span class="hljs-attr">hooks</span>: [<span class="hljs-built_in">require</span>(<span class="hljs-string">"./hook"</span>)],
});
</code></pre>
<h2 id="gru-cloud-workflow">GruCloud Workflow</h2>
<p>This chart depicts the workflow with the main <strong>gc</strong> commands:</p>
<ul>
<li>gc info</li>
<li>gc graph</li>
<li>gc apply</li>
<li>gc list</li>
<li>gc destroy</li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/grucloud-cli-commands.svg" alt="grucloud commands"></p>
<h3 id="info">Info</h3>
<p>As a way to verify that <strong>gc</strong> can connect to the AWS API, one can use the <code>info</code> command:</p>
<pre><code class="language-sh hljs" data-code="gc info
" style="position: relative;">gc info
</code></pre>
<pre><code class="language-txt hljs" data-code="- provider:
      name: aws
      type: aws
    accountId: 840541460064
    zone: eu-west-2a
    config:
      projectName: ec2-simple
      ec2Instance:
        name: web-server
        properties:
          InstanceType: t2.micro
          ImageId: ami-00f6a0c18edb19300
      stage: dev
      region: eu-west-2

Command &quot;gc info&quot; executed in 1s
" style="position: relative;">- provider:
      name: aws
      type: aws
    accountId: 840541460064
    zone: eu-west-2a
    config:
      projectName: ec2-simple
      ec2Instance:
        name: web-server
        properties:
          InstanceType: t2.micro
          ImageId: ami-00f6a0c18edb19300
      stage: dev
      region: eu-west-2

Command "gc info" executed in 1s
</code></pre>
<h3 id="deploy">Deploy</h3>
<p>We are ready to deploy with <code>apply</code> command:</p>
<pre><code class="language-bash hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<pre><code data-code="Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ EC2 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                           │
├────────────┬──────────┬──────────────────────────────────────────────────┤
│ Name       │ Action   │ Data                                             │
├────────────┼──────────┼──────────────────────────────────────────────────┤
│ web-server │ CREATE   │ InstanceType: t2.micro                           │
│            │          │ ImageId: ami-00f6a0c18edb19300                   │
│            │          │ MaxCount: 1                                      │
│            │          │ MinCount: 1                                      │
│            │          │ TagSpecifications:                               │
│            │          │   - ResourceType: instance                       │
│            │          │     Tags:                                        │
│            │          │       - Key: Name                                │
│            │          │         Value: web-server                        │
│            │          │       - Key: ManagedBy                           │
│            │          │         Value: GruCloud                          │
│            │          │       - Key: CreatedByProvider                   │
│            │          │         Value: aws                               │
│            │          │       - Key: stage                               │
│            │          │         Value: dev                               │
│            │          │       - Key: projectName                         │
│            │          │         Value: ec2-simple                        │
│            │          │                                                  │
└────────────┴──────────┴──────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                           │
├─────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                        │
├────────────────────┬────────────────────────────────────────────────────┤
│ EC2                │ web-server                                         │
└────────────────────┴────────────────────────────────────────────────────┘
? Are you sure to deploy 1 resource, 1 type on 1 provider? › (y/N)
" class="hljs" style="position: relative;">Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ EC2 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                           │
├────────────┬──────────┬──────────────────────────────────────────────────┤
│ Name       │ Action   │ Data                                             │
├────────────┼──────────┼──────────────────────────────────────────────────┤
│ web-server │ CREATE   │ InstanceType: t2.micro                           │
│            │          │ ImageId: ami-00f6a0c18edb19300                   │
│            │          │ MaxCount: 1                                      │
│            │          │ MinCount: 1                                      │
│            │          │ TagSpecifications:                               │
│            │          │   - ResourceType: instance                       │
│            │          │     Tags:                                        │
│            │          │       - Key: Name                                │
│            │          │         Value: web-server                        │
│            │          │       - Key: ManagedBy                           │
│            │          │         Value: GruCloud                          │
│            │          │       - Key: CreatedByProvider                   │
│            │          │         Value: aws                               │
│            │          │       - Key: stage                               │
│            │          │         Value: dev                               │
│            │          │       - Key: projectName                         │
│            │          │         Value: ec2-simple                        │
│            │          │                                                  │
└────────────┴──────────┴──────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                           │
├─────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                        │
├────────────────────┬────────────────────────────────────────────────────┤
│ EC2                │ web-server                                         │
└────────────────────┴────────────────────────────────────────────────────┘
? Are you sure to deploy 1 resource, 1 type on 1 provider? › (y/N)
</code></pre>
<p>At this point, you are allowed to look at what is going to be deployed.
Type <code>y</code> to accept:</p>
<pre><code data-code="Deploying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Deploying
    ✓ EC2 1/1
1 resource deployed of 1 type and 1 provider
Running OnDeployedGlobal resources on 1 provider: aws
Command &quot;gc a&quot; executed in 1m 29s
" class="hljs" style="position: relative;">Deploying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Deploying
    ✓ EC2 1/1
1 resource deployed of 1 type and 1 provider
Running OnDeployedGlobal resources on 1 provider: aws
Command "gc a" executed in 1m 29s
</code></pre>
<p>When <code>gc apply</code> is executed a second time, resources should not be created or destroyed.</p>
<pre><code class="language-sh hljs" data-code="gc a
" style="position: relative;">gc a
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
  ✓ Querying
    ✓ EC2 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                                           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
Nothing to deploy
Running OnDeployedGlobal resources on 1 provider: aws
Command &quot;gc a&quot; executed in 9s
" style="position: relative;">Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
  ✓ Querying
    ✓ EC2 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                                           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
Nothing to deploy
Running OnDeployedGlobal resources on 1 provider: aws
Command "gc a" executed in 9s
</code></pre>
<p>As expected, nothing to deploy, the target resources defined in the code match the live resources.</p>
<h3 id="list">List</h3>
<p>To list all the resources, and generate a diagram:</p>
<pre><code data-code="gc list --graph --all
" class="hljs" style="position: relative;">gc list --graph --all
</code></pre>
<p>This will include the default AWS resources such as VPC, subnet, internet gateway, and security group.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-simple/artifacts/diagram-live.svg" alt="graph-live"></p>
<p>To list only the resources created by GruCloud:</p>
<pre><code data-code="gc list --our
" class="hljs" style="position: relative;">gc list --our
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                                                          │
├────────────┬─────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name       │ Data                                                                                │ Our  │
├────────────┼─────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ web-server │ AmiLaunchIndex: 0                                                                   │ Yes  │
│            │ ImageId: ami-00f6a0c18edb19300                                                      │      │
│            │ InstanceId: i-016628a1b6a6a2f91                                                     │      │
│            │ InstanceType: t3.micro                                                              │      │
│            │ LaunchTime: 2021-04-29T23:10:44.000Z                                                │      │
│            │ Monitoring:                                                                         │      │
│            │   State: disabled                                                                   │      │
│            │ Placement:                                                                          │      │
│            │   AvailabilityZone: eu-west-2a                                                      │      │
│            │   GroupName:                                                                        │      │
│            │   Tenancy: default                                                                  │      │
│            │ PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                          │      │
│            │ PrivateIpAddress: 172.31.2.146                                                      │      │
│            │ ProductCodes: []                                                                    │      │
│            │ PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com                    │      │
│            │ PublicIpAddress: 18.132.98.216                                                      │      │
│            │ State:                                                                              │      │
│            │   Code: 16                                                                          │      │
│            │   Name: running                                                                     │      │
│            │ StateTransitionReason:                                                              │      │
│            │ SubnetId: subnet-0f6f085fc384bf8ce                                                  │      │
│            │ VpcId: vpc-bbbafcd3                                                                 │      │
│            │ Architecture: x86_64                                                                │      │
│            │ BlockDeviceMappings:                                                                │      │
│            │   - DeviceName: /dev/sda1                                                           │      │
│            │     Ebs:                                                                            │      │
│            │       AttachTime: 2021-04-29T23:10:45.000Z                                          │      │
│            │       DeleteOnTermination: true                                                     │      │
│            │       Status: attached                                                              │      │
│            │       VolumeId: vol-0a88a34248fe18740                                               │      │
│            │ ClientToken: 7ef5fd60-e962-400f-a2b9-37719d8329ed                                   │      │
│            │ EbsOptimized: false                                                                 │      │
│            │ EnaSupport: true                                                                    │      │
│            │ Hypervisor: xen                                                                     │      │
│            │ ElasticGpuAssociations: []                                                          │      │
│            │ ElasticInferenceAcceleratorAssociations: []                                         │      │
│            │ NetworkInterfaces:                                                                  │      │
│            │   - Association:                                                                    │      │
│            │       IpOwnerId: amazon                                                             │      │
│            │       PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com              │      │
│            │       PublicIp: 18.132.98.216                                                       │      │
│            │     Attachment:                                                                     │      │
│            │       AttachTime: 2021-04-29T23:10:44.000Z                                          │      │
│            │       AttachmentId: eni-attach-02744addcff43ecbb                                    │      │
│            │       DeleteOnTermination: true                                                     │      │
│            │       DeviceIndex: 0                                                                │      │
│            │       Status: attached                                                              │      │
│            │       NetworkCardIndex: 0                                                           │      │
│            │     Description:                                                                    │      │
│            │     Groups:                                                                         │      │
│            │       - GroupName: default                                                          │      │
│            │         GroupId: sg-f4139a96                                                        │      │
│            │     Ipv6Addresses: []                                                               │      │
│            │     MacAddress: 06:ee:ef:d7:1c:48                                                   │      │
│            │     NetworkInterfaceId: eni-06e9d87ff776cf40f                                       │      │
│            │     OwnerId: 840541460064                                                           │      │
│            │     PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                      │      │
│            │     PrivateIpAddress: 172.31.2.146                                                  │      │
│            │     PrivateIpAddresses:                                                             │      │
│            │       - Association:                                                                │      │
│            │           IpOwnerId: amazon                                                         │      │
│            │           PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com          │      │
│            │           PublicIp: 18.132.98.216                                                   │      │
│            │         Primary: true                                                               │      │
│            │         PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                  │      │
│            │         PrivateIpAddress: 172.31.2.146                                              │      │
│            │     SourceDestCheck: true                                                           │      │
│            │     Status: in-use                                                                  │      │
│            │     SubnetId: subnet-0f6f085fc384bf8ce                                              │      │
│            │     VpcId: vpc-bbbafcd3                                                             │      │
│            │     InterfaceType: interface                                                        │      │
│            │ RootDeviceName: /dev/sda1                                                           │      │
│            │ RootDeviceType: ebs                                                                 │      │
│            │ SecurityGroups:                                                                     │      │
│            │   - GroupName: default                                                              │      │
│            │     GroupId: sg-f4139a96                                                            │      │
│            │ SourceDestCheck: true                                                               │      │
│            │ Tags:                                                                               │      │
│            │   - Key: Name                                                                       │      │
│            │     Value: web-server                                                               │      │
│            │   - Key: stage                                                                      │      │
│            │     Value: dev                                                                      │      │
│            │   - Key: CreatedByProvider                                                          │      │
│            │     Value: aws                                                                      │      │
│            │   - Key: ManagedBy                                                                  │      │
│            │     Value: GruCloud                                                                 │      │
│            │   - Key: projectName                                                                │      │
│            │     Value: ec2-simple                                                               │      │
│            │ VirtualizationType: hvm                                                             │      │
│            │ CpuOptions:                                                                         │      │
│            │   CoreCount: 1                                                                      │      │
│            │   ThreadsPerCore: 2                                                                 │      │
│            │ CapacityReservationSpecification:                                                   │      │
│            │   CapacityReservationPreference: open                                               │      │
│            │ HibernationOptions:                                                                 │      │
│            │   Configured: false                                                                 │      │
│            │ Licenses: []                                                                        │      │
│            │ MetadataOptions:                                                                    │      │
│            │   State: applied                                                                    │      │
│            │   HttpTokens: optional                                                              │      │
│            │   HttpPutResponseHopLimit: 1                                                        │      │
│            │   HttpEndpoint: enabled                                                             │      │
│            │ EnclaveOptions:                                                                     │      │
│            │   Enabled: false                                                                    │      │
│            │                                                                                     │      │
└────────────┴─────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                    │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────────┤
│ EC2                │ web-server                                                                        │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────────┘
1 resource, 7 types, 1 provider
Command &quot;gc l -o&quot; executed in 7s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                                                          │
├────────────┬─────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name       │ Data                                                                                │ Our  │
├────────────┼─────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ web-server │ AmiLaunchIndex: 0                                                                   │ Yes  │
│            │ ImageId: ami-00f6a0c18edb19300                                                      │      │
│            │ InstanceId: i-016628a1b6a6a2f91                                                     │      │
│            │ InstanceType: t3.micro                                                              │      │
│            │ LaunchTime: 2021-04-29T23:10:44.000Z                                                │      │
│            │ Monitoring:                                                                         │      │
│            │   State: disabled                                                                   │      │
│            │ Placement:                                                                          │      │
│            │   AvailabilityZone: eu-west-2a                                                      │      │
│            │   GroupName:                                                                        │      │
│            │   Tenancy: default                                                                  │      │
│            │ PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                          │      │
│            │ PrivateIpAddress: 172.31.2.146                                                      │      │
│            │ ProductCodes: []                                                                    │      │
│            │ PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com                    │      │
│            │ PublicIpAddress: 18.132.98.216                                                      │      │
│            │ State:                                                                              │      │
│            │   Code: 16                                                                          │      │
│            │   Name: running                                                                     │      │
│            │ StateTransitionReason:                                                              │      │
│            │ SubnetId: subnet-0f6f085fc384bf8ce                                                  │      │
│            │ VpcId: vpc-bbbafcd3                                                                 │      │
│            │ Architecture: x86_64                                                                │      │
│            │ BlockDeviceMappings:                                                                │      │
│            │   - DeviceName: /dev/sda1                                                           │      │
│            │     Ebs:                                                                            │      │
│            │       AttachTime: 2021-04-29T23:10:45.000Z                                          │      │
│            │       DeleteOnTermination: true                                                     │      │
│            │       Status: attached                                                              │      │
│            │       VolumeId: vol-0a88a34248fe18740                                               │      │
│            │ ClientToken: 7ef5fd60-e962-400f-a2b9-37719d8329ed                                   │      │
│            │ EbsOptimized: false                                                                 │      │
│            │ EnaSupport: true                                                                    │      │
│            │ Hypervisor: xen                                                                     │      │
│            │ ElasticGpuAssociations: []                                                          │      │
│            │ ElasticInferenceAcceleratorAssociations: []                                         │      │
│            │ NetworkInterfaces:                                                                  │      │
│            │   - Association:                                                                    │      │
│            │       IpOwnerId: amazon                                                             │      │
│            │       PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com              │      │
│            │       PublicIp: 18.132.98.216                                                       │      │
│            │     Attachment:                                                                     │      │
│            │       AttachTime: 2021-04-29T23:10:44.000Z                                          │      │
│            │       AttachmentId: eni-attach-02744addcff43ecbb                                    │      │
│            │       DeleteOnTermination: true                                                     │      │
│            │       DeviceIndex: 0                                                                │      │
│            │       Status: attached                                                              │      │
│            │       NetworkCardIndex: 0                                                           │      │
│            │     Description:                                                                    │      │
│            │     Groups:                                                                         │      │
│            │       - GroupName: default                                                          │      │
│            │         GroupId: sg-f4139a96                                                        │      │
│            │     Ipv6Addresses: []                                                               │      │
│            │     MacAddress: 06:ee:ef:d7:1c:48                                                   │      │
│            │     NetworkInterfaceId: eni-06e9d87ff776cf40f                                       │      │
│            │     OwnerId: 840541460064                                                           │      │
│            │     PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                      │      │
│            │     PrivateIpAddress: 172.31.2.146                                                  │      │
│            │     PrivateIpAddresses:                                                             │      │
│            │       - Association:                                                                │      │
│            │           IpOwnerId: amazon                                                         │      │
│            │           PublicDnsName: ec2-18-132-98-216.eu-west-2.compute.amazonaws.com          │      │
│            │           PublicIp: 18.132.98.216                                                   │      │
│            │         Primary: true                                                               │      │
│            │         PrivateDnsName: ip-172-31-2-146.eu-west-2.compute.internal                  │      │
│            │         PrivateIpAddress: 172.31.2.146                                              │      │
│            │     SourceDestCheck: true                                                           │      │
│            │     Status: in-use                                                                  │      │
│            │     SubnetId: subnet-0f6f085fc384bf8ce                                              │      │
│            │     VpcId: vpc-bbbafcd3                                                             │      │
│            │     InterfaceType: interface                                                        │      │
│            │ RootDeviceName: /dev/sda1                                                           │      │
│            │ RootDeviceType: ebs                                                                 │      │
│            │ SecurityGroups:                                                                     │      │
│            │   - GroupName: default                                                              │      │
│            │     GroupId: sg-f4139a96                                                            │      │
│            │ SourceDestCheck: true                                                               │      │
│            │ Tags:                                                                               │      │
│            │   - Key: Name                                                                       │      │
│            │     Value: web-server                                                               │      │
│            │   - Key: stage                                                                      │      │
│            │     Value: dev                                                                      │      │
│            │   - Key: CreatedByProvider                                                          │      │
│            │     Value: aws                                                                      │      │
│            │   - Key: ManagedBy                                                                  │      │
│            │     Value: GruCloud                                                                 │      │
│            │   - Key: projectName                                                                │      │
│            │     Value: ec2-simple                                                               │      │
│            │ VirtualizationType: hvm                                                             │      │
│            │ CpuOptions:                                                                         │      │
│            │   CoreCount: 1                                                                      │      │
│            │   ThreadsPerCore: 2                                                                 │      │
│            │ CapacityReservationSpecification:                                                   │      │
│            │   CapacityReservationPreference: open                                               │      │
│            │ HibernationOptions:                                                                 │      │
│            │   Configured: false                                                                 │      │
│            │ Licenses: []                                                                        │      │
│            │ MetadataOptions:                                                                    │      │
│            │   State: applied                                                                    │      │
│            │   HttpTokens: optional                                                              │      │
│            │   HttpPutResponseHopLimit: 1                                                        │      │
│            │   HttpEndpoint: enabled                                                             │      │
│            │ EnclaveOptions:                                                                     │      │
│            │   Enabled: false                                                                    │      │
│            │                                                                                     │      │
└────────────┴─────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                    │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────────┤
│ EC2                │ web-server                                                                        │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────────┘
1 resource, 7 types, 1 provider
Command "gc l -o" executed in 7s
</code></pre>
<blockquote>
<p>Note that tags have been added to the EC2 Instance, it gives GruCloud a way to identify the resources under its control. Unlike other infrastructure as code tools such as Terraform and Pulumi, GruCloud does not need a <em>state</em> file. Hence removing a lot of complexity and issues.</p>
</blockquote>
<h3 id="update">Update</h3>
<p>The ec2 instance configuration might change, for instance, let's modify the machine type to <code>t3.micro</code> located in <em>config.js</em></p>
<p>The <code>plan</code> command is a read-only command which fetches the live resources and compares them with the target resources defined in the code.</p>
<pre><code class="language-sh hljs" data-code="gc plan
" style="position: relative;">gc plan
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
  ✓ Querying
    ✓ EC2 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                                           │
├────────────┬──────────┬──────────────────────────────────────────────────────────────────┤
│ Name       │ Action   │ Data                                                             │
├────────────┼──────────┼──────────────────────────────────────────────────────────────────┤
│ web-server │ UPDATE   │ added:                                                           │
│            │          │ updated:                                                         │
│            │          │   InstanceType: t3.micro                                         │
│            │          │                                                                  │
└────────────┴──────────┴──────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                                           │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                        │
├────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2                │ web-server                                                         │
└────────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command &quot;gc plan&quot; executed in 5s
" style="position: relative;">Querying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 13/13
  ✓ Querying
    ✓ EC2 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2 from aws                                                                           │
├────────────┬──────────┬──────────────────────────────────────────────────────────────────┤
│ Name       │ Action   │ Data                                                             │
├────────────┼──────────┼──────────────────────────────────────────────────────────────────┤
│ web-server │ UPDATE   │ added:                                                           │
│            │          │ updated:                                                         │
│            │          │   InstanceType: t3.micro                                         │
│            │          │                                                                  │
└────────────┴──────────┴──────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider aws                                                           │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                        │
├────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2                │ web-server                                                         │
└────────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command "gc plan" executed in 5s
</code></pre>
<p>Let's apply the change:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<blockquote>
<p>Bear in mind that the machine requires to be stopped and restarted.</p>
</blockquote>
<p>Trust but verify, hence, list the EC2 instances and check the <code>InstanceType</code> has been changed.</p>
<pre><code class="language-sh hljs" data-code="gc l -t Instance
" style="position: relative;">gc l -t Instance
</code></pre>
<h3 id="output">Output</h3>
<p>Another useful command is <em>gc output</em>, which extract information for a specific field of a given resource</p>
<pre><code data-code="gc output -t Instance --name web-server -f InstanceType
" class="hljs" style="position: relative;">gc output -t Instance --name web-server -f InstanceType
</code></pre>
<pre><code class="language-txt hljs" data-code="t3.micro
" style="position: relative;">t3.micro
</code></pre>
<p>Nested field can be accessed too, for example, let's retrieve the public IP address attached to the EC2 instance:</p>
<pre><code class="language-sh hljs" data-code="gc output -t Instance --name web-server -f 'NetworkInterfaces[0].Association.PublicIp'
" style="position: relative;">gc output -t Instance --name web-server -f 'NetworkInterfaces[0].Association.PublicIp'
</code></pre>
<pre><code class="language-txt hljs" data-code="18.130.34.212
" style="position: relative;">18.130.34.212
</code></pre>
<p>The temptation to ping is high:</p>
<pre><code class="language-sh hljs" data-code="ping \`gc output -t Instance --name web-server -f 'NetworkInterfaces[0].Association.PublicIp'\`
" style="position: relative;">ping \`gc output -t Instance --name web-server -f 'NetworkInterfaces[0].Association.PublicIp'\`
</code></pre>
<pre><code class="language-txt hljs" data-code="PING 18.130.34.212 (18.130.34.212): 56 data bytes
64 bytes from 18.130.34.212: icmp_seq=0 ttl=38 time=153.799 ms
64 bytes from 18.130.34.212: icmp_seq=1 ttl=38 time=153.583 ms
64 bytes from 18.130.34.212: icmp_seq=2 ttl=38 time=140.622 ms
" style="position: relative;">PING 18.130.34.212 (18.130.34.212): 56 data bytes
64 bytes from 18.130.34.212: icmp_seq=0 ttl=38 time=153.799 ms
64 bytes from 18.130.34.212: icmp_seq=1 ttl=38 time=153.583 ms
64 bytes from 18.130.34.212: icmp_seq=2 ttl=38 time=140.622 ms
</code></pre>
<h3 id="destroy">Destroy</h3>
<p>Time to destroy the resources allocated and therefore save a lot of £\$€.</p>
<pre><code class="language-bash hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<pre><code data-code="Find Deletable resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
? Are you sure to destroy 1 resource, 1 type on 1 provider? › (y/N)

" class="hljs" style="position: relative;">Find Deletable resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
? Are you sure to destroy 1 resource, 1 type on 1 provider? › (y/N)

</code></pre>
<p>Once again, you are allowed to look at what is going to be destroyed.
Type 'y' to confirm the destruction:</p>
<pre><code data-code="Destroying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Destroying
    ✓ EC2 1/1
1 resource destroyed, 1 type on 1 provider
Running OnDestroyedGlobal resources on 1 provider: aws
Command &quot;gc destroy&quot; executed in 1m 29s
" class="hljs" style="position: relative;">Destroying resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Destroying
    ✓ EC2 1/1
1 resource destroyed, 1 type on 1 provider
Running OnDestroyedGlobal resources on 1 provider: aws
Command "gc destroy" executed in 1m 29s
</code></pre>
<p>Let's run the <code>gc list</code> command with the <code>Instance</code> filter to verify the I
ec2 instance is gone:</p>
<pre><code data-code="gc l -t Instance
" class="hljs" style="position: relative;">gc l -t Instance
</code></pre>
<pre><code data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
└─────────────────────────────────────────────────────────────────────────┘
0 resources, 0 types, 1 provider
Command &quot;gc list -t Instance&quot; executed in 3s
" class="hljs" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
└─────────────────────────────────────────────────────────────────────────┘
0 resources, 0 types, 1 provider
Command "gc list -t Instance" executed in 3s
</code></pre>
<p>This example demonstrates how to code a very basic infrastructure with one EC2 instance, and how can we use the <code>gc apply</code>, <code>gc list</code>, <code>gc destroy</code>, and <code>gc graph</code> to manage the infrastructure.</p>
<p>It paves the way for more <a href="https://www.grucloud.com/docs/aws/AwsExamples">AWS examples</a></p>
<h3 id="graph">Graph</h3>
<p>A picture is worth a thousand words, GruCloud generates an SVG file describing the resources and their relationship.</p>
<pre><code data-code="gc graph
" class="hljs" style="position: relative;">gc graph
</code></pre>
<p>Here is the graph of a typical web application managed by Kubernetes running on AWS where the master node is managed by EKS.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/eks-lean/artifacts/diagram-target.svg" alt="kubernetes eks"></p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
