// docs/Providers/AWS/resources/AppRunner/VpcIngressConnection.md
var frontmatter = {
	"id": "VpcIngressConnection",
	"title": "VpcIngressConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vpc-ingress-connection">VpcIngressConnection</h1>
<p>Provides an AppRunner VpcIngressConnection.</p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcIngressConnection&quot;,
    group: &quot;AppRunner&quot;,
    properties: ({}) => ({
      VpcIngressConnectionName: &quot;leaderboard-backend-service&quot;,
    }),
    dependencies: ({}) => ({
      service: &quot;leaderboard-backend-service&quot;,
      vpcEndpoint: &quot;vpc-default::vpce-apprunner&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcIngressConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppRunner"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">VpcIngressConnectionName</span>: <span class="hljs-string">"leaderboard-backend-service"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">service</span>: <span class="hljs-string">"leaderboard-backend-service"</span>,
      <span class="hljs-attr">vpcEndpoint</span>: <span class="hljs-string">"vpc-default::vpce-apprunner"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppRunner/apprunner-leaderboard/resources.js">apprunner-leaderboard</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apprunner/interfaces/createvpcingressconnectioncommandinput.html">CreateVpcIngressConnectionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Service.md">AppRunner Service</a></li>
<li><a href="../VpcEndpoint.md">EC2 VpcEndpoint</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc list -t AppRunner::VpcIngressConnection
" style="position: relative;">gc list -t AppRunner::VpcIngressConnection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::VpcIngressConnection from aws                                       │
├──────────────────────────────────────────────────────────────────────────────────┤
│ name: leaderboard-backend-service                                                │
│ managedByUs: Yes                                                                 │
│ live:                                                                            │
│   AccountId: ****************                                                    │
│   CreatedAt: 2022-11-03T02:06:05.000Z                                            │
│   DomainName: 7wgvahyijq.us-east-1.awsapprunner.com                              │
│   IngressVpcConfiguration:                                                       │
│     VpcEndpointId: vpce-097bcd123874e4cd5                                        │
│     VpcId: vpc-faff3987                                                          │
│   ServiceArn: arn:aws:apprunner:us-east-1:840541460064:service/leaderboard-back… │
│   Status: FAILED_CREATION                                                        │
│   VpcIngressConnectionArn: arn:aws:apprunner:us-east-1:840541460064:vpcingressc… │
│   VpcIngressConnectionName: leaderboard-backend-service                          │
│   Tags:                                                                          │
│     - Key: gc-created-by-provider                                                │
│       Value: aws                                                                 │
│     - Key: gc-managed-by                                                         │
│       Value: grucloud                                                            │
│     - Key: gc-project-name                                                       │
│       Value: apprunner-leaderboard                                               │
│     - Key: gc-stage                                                              │
│       Value: dev                                                                 │
│     - Key: Name                                                                  │
│       Value: leaderboard-backend-service                                         │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├─────────────────────────────────┬───────────────────────────────────────────────┤
│ AppRunner::VpcIngressConnection │ leaderboard-backend-service                   │
└─────────────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t AppRunner::VpcIngressConnection&quot; executed in 4s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::VpcIngressConnection from aws                                       │
├──────────────────────────────────────────────────────────────────────────────────┤
│ name: leaderboard-backend-service                                                │
│ managedByUs: Yes                                                                 │
│ live:                                                                            │
│   AccountId: ****************                                                    │
│   CreatedAt: 2022-11-03T02:06:05.000Z                                            │
│   DomainName: 7wgvahyijq.us-east-1.awsapprunner.com                              │
│   IngressVpcConfiguration:                                                       │
│     VpcEndpointId: vpce-097bcd123874e4cd5                                        │
│     VpcId: vpc-faff3987                                                          │
│   ServiceArn: arn:aws:apprunner:us-east-1:840541460064:service/leaderboard-back… │
│   Status: FAILED_CREATION                                                        │
│   VpcIngressConnectionArn: arn:aws:apprunner:us-east-1:840541460064:vpcingressc… │
│   VpcIngressConnectionName: leaderboard-backend-service                          │
│   Tags:                                                                          │
│     - Key: gc-created-by-provider                                                │
│       Value: aws                                                                 │
│     - Key: gc-managed-by                                                         │
│       Value: grucloud                                                            │
│     - Key: gc-project-name                                                       │
│       Value: apprunner-leaderboard                                               │
│     - Key: gc-stage                                                              │
│       Value: dev                                                                 │
│     - Key: Name                                                                  │
│       Value: leaderboard-backend-service                                         │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├─────────────────────────────────┬───────────────────────────────────────────────┤
│ AppRunner::VpcIngressConnection │ leaderboard-backend-service                   │
└─────────────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t AppRunner::VpcIngressConnection" executed in 4s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
