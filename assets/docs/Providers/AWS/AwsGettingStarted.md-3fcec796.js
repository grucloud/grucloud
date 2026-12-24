// docs/Providers/AWS/AwsGettingStarted.md
var frontmatter = {
	"id": "AwsGettingStarted",
	"title": "Getting Started"
};
var toc = { "children": [
	{
		"value": "Use Cases",
		"id": "use-cases",
		"level": 2,
		"children": []
	},
	{
		"value": "Workflow",
		"id": "workflow",
		"level": 2,
		"children": []
	},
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
				"value": "Getting the GruCloud CLI",
				"id": "getting-the-gru-cloud-cli",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "GruCloud CLI",
		"id": "gru-cloud-cli",
		"level": 2,
		"children": [
			{
				"value": "<code>gc new</code>  Create a new project",
				"id": "gc-new-create-a-new-project",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc list</code>  List the live resources",
				"id": "gc-list-list-the-live-resources",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc gencode</code>  Generate the code",
				"id": "gc-gencode-generate-the-code",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc graph</code>  Target Graph",
				"id": "gc-graph-target-graph",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc tree</code>  Resource mind map",
				"id": "gc-tree-resource-mind-map",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc apply</code>  Update",
				"id": "gc-apply-update",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc destroy</code>  Destroy",
				"id": "gc-destroy-destroy",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Next Steps",
		"id": "next-steps",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "AWS",
		"href": "docs/Providers/AWS/index"
	},
	{
		"name": "Getting Started",
		"href": "docs/Providers/AWS/AwsGettingStarted"
	}
];
var paginationNav = { "next": {
	"name": "Configuration",
	"href": "docs/Providers/AWS/AwsConfig"
} };
var contentHtml = `<h1 id="getting-started">Getting Started</h1>
<p>This document describes how to get started with GruCloud on AWS.</p>
<h2 id="use-cases">Use Cases</h2>
<p>The following use case diagram depicts an overview of what a Solution Architect/DevOps can perform with GruCloud.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-usecase.svg" alt="grucloud-usecase"></p>
<h2 id="workflow">Workflow</h2>
<p>While the previous use case diagram shows a high-level description, the next flowchart diagram details the commands to perform to migrate an existing infrastructure to GruCloud, regardless of how the infrastructure was deployed: via the web interface, or via an IaC tool such as <em>Terraform</em>, <em>pulumi</em> or the <em>AWS CDK</em>.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-workflow.svg" alt="gc-new-workflow"></p>
<h2 id="requirements">Requirements</h2>
<ul>
<li>AWS Account</li>
<li>AWS CLI</li>
<li>Access and Secret Key</li>
</ul>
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
<h2 id="gru-cloud-cli">GruCloud CLI</h2>
<h3 id="gc-new-create-a-new-project"><code>gc new</code> Create a new project</h3>
<p>The <a href="../cli/New.md">new</a> command guides you on how to create and configure a new project.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-aws.svg" alt="gc-new-aws"></p>
<p>Below is the screencast of <strong>gc new</strong>:</p>
 <div>
    <iframe data-autoplay="" src="https://asciinema.org/a/daLrxnF4qNuuUksSugIBjmi2F/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 400px"></iframe>
</div>
<p>The boilerplate project is now created and configured.</p>
<h3 id="gc-list-list-the-live-resources"><code>gc list</code> List the live resources</h3>
<p>Visualize your current infrastructure with the <a href="../cli/List.md">list</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc list --graph
" style="position: relative;">gc list --graph
</code></pre>
<p>The following diagram is taken from the <a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Instance/ec2-vpc">ec2-vpc example</a></p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-vpc/artifacts/diagram-live.svg" alt="diagram-live.svg"></p>
<h3 id="gc-gencode-generate-the-code"><code>gc gencode</code> Generate the code</h3>
<p>The <a href="../cli/GenCode.md">gencode</a> command fetches the live resources and generate the code in <code>resource.js</code></p>
<pre><code class="language-sh hljs" data-code="gc gencode
" style="position: relative;">gc gencode
</code></pre>
<p>The following flowchart explains in more detail the process of generating the code from the live infrastructure.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-gencode.svg" alt="gc-gencode.svg"></p>
<p>At this point, the target infrastructure matches the live infrastructure.</p>
<h3 id="gc-graph-target-graph"><code>gc graph</code> Target Graph</h3>
<p>The <a href="../cli/Graph.md">graph</a> command creates a dependency graph of the target resources:</p>
<pre><code class="language-sh hljs" data-code="gc graph
" style="position: relative;">gc graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-vpc/artifacts/diagram-target.svg" alt="diagram-live.svg"></p>
<p>The diagram is written to <code>artifacts/diagram-target.svg</code>. No other tool is needed.</p>
<h3 id="gc-tree-resource-mind-map"><code>gc tree</code> Resource mind map</h3>
<p>Given the target resources defined in <em>resources.js</em>, let's generate a mindmap of the target resources by group and type with the <a href="../cli/Tree.md">tree</a> command.</p>
<pre><code class="language-sh hljs" data-code="gc tree
" style="position: relative;">gc tree
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-vpc/artifacts/resources-mindmap.svg" alt="diagram-live.svg"></p>
<h3 id="gc-apply-update"><code>gc apply</code> Update</h3>
<p>To update the infrastructure, either use the AWS console and run <strong>gc gencode</strong>, or modify directly the file <strong>resource.js</strong>.
Once done, use the <a href="../cli/Apply.md">apply</a> command to update the infrastructure:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<p>For instance, let's change the EC2 <em>InstanceType</em> from <em>t2.micro</em> to <em>t2.small</em>. The machine will be stopped, its <em>InstanceType</em> changed, and finally, the machine will be started.</p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/iab00IPqf2GCNx4nHRJQ0snKN/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 600px"></iframe></div>

<h3 id="gc-destroy-destroy"><code>gc destroy</code> Destroy</h3>
<p>Resources can be destroyed in the right order with the <a href="../cli/Destroy.md">destroy</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/0lD2ub5ltJCEifqifCWGNYAg6/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe></div>

<h2 id="next-steps">Next Steps</h2>
<ul>
<li>
<p>More information about the <a href="./AwsConfig.md">configuration</a> of this AWS provider.</p>
</li>
<li>
<p>Browse the various <a href="https://github.com/grucloud/grucloud/tree/main/examples/aws">examples</a> which helps to find out how to use this software.</p>
</li>
<li>
<p>800+ Available <a href="./AwsResources.md">Aws Resources</a></p>
</li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
