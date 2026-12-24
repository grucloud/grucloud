// docs/Providers/AWS/howto/AwsModuleHowto.md
var frontmatter = {
	"id": "AwsModuleHowto",
	"title": "How to implement a new AWS Module"
};
var toc = { "children": [
	{
		"value": "Clone the code",
		"id": "clone-the-code",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Module boilerplate",
		"id": "module-boilerplate",
		"level": 2,
		"children": []
	},
	{
		"value": ".npmignore",
		"id": "npmignore",
		"level": 2,
		"children": []
	},
	{
		"value": "Install dependencies",
		"id": "install-dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "config.js",
		"id": "config-js",
		"level": 2,
		"children": [{
			"value": "iac.js",
			"id": "iac-js",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "package.json",
		"id": "package-json",
		"level": 2,
		"children": []
	},
	{
		"value": "config.js",
		"id": "config-js",
		"level": 2,
		"children": []
	},
	{
		"value": "iac.js",
		"id": "iac-js",
		"level": 2,
		"children": []
	},
	{
		"value": "Generate the dependency graph",
		"id": "generate-the-dependency-graph",
		"level": 2,
		"children": []
	},
	{
		"value": "Running with gc",
		"id": "running-with-gc",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="how-to-implement-a-new-aws-module">How to implement a new AWS Module</h1>
<p>This document will guide you through the implementation of new module for the <a href="https://www.npmjs.com/package/@grucloud/provider-aws">GruCloud AWS provider</a>.</p>
<p>A GruCloud module is just a bunch of functions to create a set of related resources, packaged and distributed with the node package manager NPM</p>
<p>Case study: VPC suited for EKS, the Amazon Elastic Kubernetes Service.
The following resources are required to create an EKS Cluster:</p>
<ul>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/Vpc">VPC</a></li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/InternetGateway">Internet Gateway</a>: one internet gateway attached to the VPC</li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/Subnet">Subnet</a>: 2 public and 2 private subnets belong to the VPC.</li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/SecurityGroup">SecurityGroup</a></li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/ElasticIpAddress">Elastic IP Address</a>: required by the NAT Gateway</li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/NatGateway">NAT Gateway</a>: a NAT gateway to allow the ec2 instances to connect to internet.</li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/RouteTable">Route Table</a></li>
<li><a href="https://www.grucloud.com/docs/aws/resources/EC2/Route">Route</a>: 3 routes for the public subnet and 3 routes for the private subnet</li>
</ul>
<p>A picture is worth a thousand word, we'll be able to generate this dependency graph at the end of this tutorial:
<img src="https://raw.githubusercontent.com/grucloud/grucloud/f6e6ad669052afd63ff18ed7315235fc86fd799b/packages/modules/aws/vpc/example/artifacts/diagram-target.svg" alt="Graph"></p>
<h1 id="requirements">Requirements</h1>
<ul>
<li>AWS account</li>
<li>AWS CLI: <code>aws --version</code></li>
<li>AWS access and secret key</li>
<li>Configure authentication ans region with <code>aws configure</code></li>
<li>Node 14: <code>node --version</code></li>
<li>VS code for editing and debugging.</li>
</ul>
<h1 id="getting-started">Getting Started</h1>
<h2 id="clone-the-code">Clone the code</h2>
<p>Visit the <a href="https://github.com/grucloud/grucloud">GruCloud github page</a> and fork the monorepo.</p>
<p>Clone the repository on your local machine:</p>
<pre><code class="language-sh hljs" data-code="git clone git@github.com:<yourusername>/grucloud.git
cd grucloud
" style="position: relative;">git clone git@github.com:&lt;yourusername&gt;/grucloud.git
cd grucloud
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<p>Install the dependencies and run the <em>bootstrap</em> npm script:</p>
<pre><code class="language-sh hljs" data-code="npm install
npm run bootstrap
" style="position: relative;">npm install
npm run bootstrap
</code></pre>
<h1 id="aws-vpc-module">Aws Vpc Module</h1>
<h2 id="module-boilerplate">Module boilerplate</h2>
<p>Change to the aws module directory:</p>
<pre><code class="language-sh hljs" data-code="cd packages/modules/aws
" style="position: relative;">cd packages/modules/aws
</code></pre>
<p>Create the module directory <em>vpc</em></p>
<pre><code class="language-sh hljs" data-code="mkdir vpc
cd vpc
" style="position: relative;">mkdir vpc
cd vpc
</code></pre>
<p>We'll create the <em>package.json</em> with <code>npm init</code></p>
<p>The package name in this case is <em>@grucloud/module-aws-vpc</em>.</p>
<p>The entry point will be <em>iac.js</em></p>
<pre><code class="language-sh hljs" data-code="npm init
" style="position: relative;">npm init
</code></pre>
<h2 id="npmignore">.npmignore</h2>
<p>This code will be published to NPM, therefore ensure <em>.npmignore</em> excludes files and directories not needed by the published packages: logs, examples and tests.</p>
<pre><code data-code="node_modules/
*.log
.vscode/
**/test/*
example
" class="hljs" style="position: relative;">node_modules/
*.log
.vscode/
**/test/*
example
</code></pre>
<h2 id="install-dependencies">Install dependencies</h2>
<p>Install the npm dependencies for this AWS module:</p>
<pre><code data-code="npm install @grucloud/core @grucloud/provider-aws
" class="hljs" style="position: relative;">npm install @grucloud/core @grucloud/provider-aws
</code></pre>
<h2 id="config-js">config.js</h2>
<p>Create the <em>config.js</em> file:</p>
<pre><code class="language-js hljs" data-code="module.exports = ({ region }) => ({
  vpc: {
    vpc: { name: &quot;vpc&quot;, CidrBlock: &quot;192.168.0.0/16&quot;, Tags },
    internetGateway: { name: &quot;internet-gateway&quot; },
    eip: { name: &quot;eip&quot; },
    subnets: {
      publicTags: [],
      public: [
        {
          name: &quot;subnet-public-1&quot;,
          CidrBlock: &quot;192.168.0.0/19&quot;,
          AvailabilityZone: \`\${region}a\`,
        },
        {
          name: &quot;subnet-public-2&quot;,
          CidrBlock: &quot;192.168.32.0/19&quot;,
          AvailabilityZone: \`\${region}b\`,
        },
        {
          name: &quot;subnet-public-3&quot;,
          CidrBlock: &quot;192.168.64.0/19&quot;,
          AvailabilityZone: \`\${region}c\`,
        },
      ],
      privateTags: [],
      private: [
        {
          name: &quot;subnet-private-1&quot;,
          CidrBlock: &quot;192.168.96.0/19&quot;,
          AvailabilityZone: \`\${region}a\`,
        },
        {
          name: &quot;subnet-private-2&quot;,
          CidrBlock: &quot;192.168.128.0/19&quot;,
          AvailabilityZone: \`\${region}b\`,
        },
        {
          name: &quot;subnet-private-3&quot;,
          CidrBlock: &quot;192.168.160.0/19&quot;,
          AvailabilityZone: \`\${region}c\`,
        },
      ],
    },
  },
});
" style="position: relative;"><span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">(<span class="hljs-params">{ region }</span>) =&gt;</span> ({
  <span class="hljs-attr">vpc</span>: {
    <span class="hljs-attr">vpc</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"vpc"</span>, <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.0.0/16"</span>, <span class="hljs-title class_">Tags</span> },
    <span class="hljs-attr">internetGateway</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"internet-gateway"</span> },
    <span class="hljs-attr">eip</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"eip"</span> },
    <span class="hljs-attr">subnets</span>: {
      <span class="hljs-attr">publicTags</span>: [],
      <span class="hljs-attr">public</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-public-1"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.0.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>a\`</span>,
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-public-2"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.32.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>b\`</span>,
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-public-3"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.64.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>c\`</span>,
        },
      ],
      <span class="hljs-attr">privateTags</span>: [],
      <span class="hljs-attr">private</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-private-1"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.96.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>a\`</span>,
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-private-2"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.128.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>b\`</span>,
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-private-3"</span>,
          <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.160.0/19"</span>,
          <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${region}</span>c\`</span>,
        },
      ],
    },
  },
});
</code></pre>
<h3 id="iac-js">iac.js</h3>
<p>For a module, the <em>iac.js</em> must exports the <strong>createResources</strong> function which takes an already created AWS provider. This <strong>createResources</strong> is responsible for creating VPC, subnets, internet gateway, NAT gateway and an elastic IP address.</p>
<p>We'll also exports the <em>config</em> from here.</p>
<pre><code class="language-js hljs" data-code="// TODO
" style="position: relative;"><span class="hljs-comment">// TODO</span>
</code></pre>
<h1 id="example">Example</h1>
<p>It is time to create an example to consume this module.</p>
<p>We'll create its directory and package.json, install the dependencies, and create the <em>config.js</em> an <em>iac.js</em> file.</p>
<pre><code class="language-sh hljs" data-code="mkdir example
cd example
" style="position: relative;">mkdir example
cd example
</code></pre>
<h2 id="package-json">package.json</h2>
<p>Let's create the package.json with <code>npm init</code>:</p>
<ul>
<li>The package name in this case is <em>@grucloud/example-module-aws-vpc</em></li>
<li>The entry point is <em>iac.js</em></li>
</ul>
<pre><code data-code="npm init
" class="hljs" style="position: relative;">npm init
</code></pre>
<p>This package is not meant to be pusblished to NPM, hence set the <em>private</em> package.json field to <em>true</em></p>
<p>We'll install the module <em>@grucloud/module-aws-vpc</em> that has been implemented in the last steps:</p>
<pre><code class="language-sh hljs" data-code="npm install @grucloud/core @grucloud/provider-aws @grucloud/module-aws-vpc
" style="position: relative;">npm install @grucloud/core @grucloud/provider-aws @grucloud/module-aws-vpc
</code></pre>
<h2 id="config-js">config.js</h2>
<p>The example config is rather simple, we can set the tags for the VPCs and subnets.</p>
<pre><code class="language-js hljs" data-code="const pkg = require(&quot;./package.json&quot;);
module.exports = ({ region }) => ({
  projectName: pkg.name,
  vpc: {
    vpc: { Tags: [] },
    subnets: {
      publicTags: [],
      privateTags: [],
    },
  },
});
" style="position: relative;"><span class="hljs-keyword">const</span> pkg = <span class="hljs-built_in">require</span>(<span class="hljs-string">"./package.json"</span>);
<span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">(<span class="hljs-params">{ region }</span>) =&gt;</span> ({
  <span class="hljs-attr">projectName</span>: pkg.<span class="hljs-property">name</span>,
  <span class="hljs-attr">vpc</span>: {
    <span class="hljs-attr">vpc</span>: { <span class="hljs-title class_">Tags</span>: [] },
    <span class="hljs-attr">subnets</span>: {
      <span class="hljs-attr">publicTags</span>: [],
      <span class="hljs-attr">privateTags</span>: [],
    },
  },
});
</code></pre>
<h2 id="iac-js">iac.js</h2>
<p>The file will export the <em>createStack</em> function. It uses the <em>createResources</em> and <em>config</em> function from this module: <em>@grucloud/module-aws-vpc</em>.</p>
<pre><code class="language-js hljs" data-code="const { AwsProvider } = require(&quot;@grucloud/provider-aws&quot;);
const ModuleAwsVpc = require(&quot;@grucloud/module-aws-vpc&quot;);
// const ModuleAwsVpc = require(&quot;../iac&quot;); When the package is not published yet.

exports.createStack = async ({ createProvider }) => {
  const provider = createProvider(AwsProvider, {
    configs: [require(&quot;./config&quot;), ModuleAwsVpc.config],
  });
  const resources = await ModuleAwsVpc.createResources({
    provider,
  });
  return {
    provider,
    resources,
  };
};
" style="position: relative;"><span class="hljs-keyword">const</span> { <span class="hljs-title class_">AwsProvider</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/provider-aws"</span>);
<span class="hljs-keyword">const</span> <span class="hljs-title class_">ModuleAwsVpc</span> = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/module-aws-vpc"</span>);
<span class="hljs-comment">// const ModuleAwsVpc = require("../iac"); When the package is not published yet.</span>

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createStack</span> = <span class="hljs-keyword">async</span> ({ createProvider }) =&gt; {
  <span class="hljs-keyword">const</span> provider = <span class="hljs-title function_">createProvider</span>(<span class="hljs-title class_">AwsProvider</span>, {
    <span class="hljs-attr">configs</span>: [<span class="hljs-built_in">require</span>(<span class="hljs-string">"./config"</span>), <span class="hljs-title class_">ModuleAwsVpc</span>.<span class="hljs-property">config</span>],
  });
  <span class="hljs-keyword">const</span> resources = <span class="hljs-keyword">await</span> <span class="hljs-title class_">ModuleAwsVpc</span>.<span class="hljs-title function_">createResources</span>({
    provider,
  });
  <span class="hljs-keyword">return</span> {
    provider,
    resources,
  };
};
</code></pre>
<h2 id="generate-the-dependency-graph">Generate the dependency graph</h2>
<p>Things can get quickly complicated, especially in term of dependencies. Some resources needs to created before others. Same for destruction, the order is paramount.</p>
<p>The <code>graph</code> command generates a graph from the <em>iac.js</em> file in the form of a <em>.dot</em> file and an SVG.</p>
<pre><code data-code="gc graph
" class="hljs" style="position: relative;">gc graph
</code></pre>
<h2 id="running-with-gc">Running with gc</h2>
<p>At this stage, one can use the usual <em>gc</em> commands: <em>plan</em>, <em>apply</em>, <em>list</em> and <em>destroy</em></p>
<h1 id="testing-with-node-js">Testing with Node.js</h1>
<p>Testing the module is not an option. We'll use the test runner of Node.js to write and run the test suite, so there is nothing to install.</p>
<p>Now we'll add a new entry in the <em>scripts</em> section of our <em>package.json</em></p>
<pre><code class="language-json hljs" data-code="//package.json
  &quot;scripts&quot;: {
    &quot;test&quot;: &quot;node --test --test-timeout=300000 'test/**/*.test.js'&quot;
  },
" style="position: relative;">//package.json
  "scripts": {
    "test": "node --test --test-timeout=300000 'test/**/*.test.js'"
  },
</code></pre>
<p>Finally let's create a test suite for this module.
Create the <em>test</em> directory and add <em>iac.test.js</em> with the following content:</p>
<pre><code class="language-js hljs" data-code="// test/iac.test.js
const { before, describe, it } = require(&quot;node:test&quot;);
const assert = require(&quot;assert&quot;);
const cliCommands = require(&quot;@grucloud/core/cli/cliCommands&quot;);
const { createStack } = require(&quot;../example/iac&quot;);
const config = require(&quot;../example/config&quot;);

describe(&quot;AWS VPC Module&quot;, async function () {
  before(async function () {});
  it(&quot;run workflow&quot;, { timeout: 35 * 60e3 }, async function () {
    const infra = await createStack({ config });

    await cliCommands.planDestroy({
      infra,
      commandOptions: { force: true },
    });
    await cliCommands.planApply({
      infra,
      commandOptions: { force: true },
    });
    await cliCommands.planDestroy({
      infra,
      commandOptions: { force: true },
    });
    // TODO list should be empty
    const result = await cliCommands.list({
      infra,
      commandOptions: { our: true },
    });
    assert(result);
  });
});
" style="position: relative;"><span class="hljs-comment">// test/iac.test.js</span>
<span class="hljs-keyword">const</span> { before, describe, it } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"node:test"</span>);
<span class="hljs-keyword">const</span> assert = <span class="hljs-built_in">require</span>(<span class="hljs-string">"assert"</span>);
<span class="hljs-keyword">const</span> cliCommands = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/core/cli/cliCommands"</span>);
<span class="hljs-keyword">const</span> { createStack } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"../example/iac"</span>);
<span class="hljs-keyword">const</span> config = <span class="hljs-built_in">require</span>(<span class="hljs-string">"../example/config"</span>);

<span class="hljs-title function_">describe</span>(<span class="hljs-string">"AWS VPC Module"</span>, <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
  <span class="hljs-title function_">before</span>(<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {});
  <span class="hljs-title function_">it</span>(<span class="hljs-string">"run workflow"</span>, { <span class="hljs-attr">timeout</span>: <span class="hljs-number">35</span> * <span class="hljs-number">60e3</span> }, <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
    <span class="hljs-keyword">const</span> infra = <span class="hljs-keyword">await</span> <span class="hljs-title function_">createStack</span>({ config });

    <span class="hljs-keyword">await</span> cliCommands.<span class="hljs-title function_">planDestroy</span>({
      infra,
      <span class="hljs-attr">commandOptions</span>: { <span class="hljs-attr">force</span>: <span class="hljs-literal">true</span> },
    });
    <span class="hljs-keyword">await</span> cliCommands.<span class="hljs-title function_">planApply</span>({
      infra,
      <span class="hljs-attr">commandOptions</span>: { <span class="hljs-attr">force</span>: <span class="hljs-literal">true</span> },
    });
    <span class="hljs-keyword">await</span> cliCommands.<span class="hljs-title function_">planDestroy</span>({
      infra,
      <span class="hljs-attr">commandOptions</span>: { <span class="hljs-attr">force</span>: <span class="hljs-literal">true</span> },
    });
    <span class="hljs-comment">// TODO list should be empty</span>
    <span class="hljs-keyword">const</span> result = <span class="hljs-keyword">await</span> cliCommands.<span class="hljs-title function_">list</span>({
      infra,
      <span class="hljs-attr">commandOptions</span>: { <span class="hljs-attr">our</span>: <span class="hljs-literal">true</span> },
    });
    <span class="hljs-title function_">assert</span>(result);
  });
});
</code></pre>
<p>Ready to execute the test suite ?</p>
<pre><code class="language-sh hljs" data-code="npm test
" style="position: relative;">npm test
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
