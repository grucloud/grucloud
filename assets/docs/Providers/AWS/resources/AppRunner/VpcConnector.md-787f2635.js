// docs/Providers/AWS/resources/AppRunner/VpcConnector.md
var frontmatter = {
	"id": "VpcConnector",
	"title": "VpcConnector"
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
var contentHtml = `<h1 id="vpc-connector">VpcConnector</h1>
<p>Provides an AppRunner VpcConnector.</p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcConnector&quot;,
    group: &quot;AppRunner&quot;,
    properties: ({}) => ({
      VpcConnectorName: &quot;connector&quot;,
      VpcConnectorRevision: 1,
    }),
    dependencies: ({}) => ({
      subnets: [
        &quot;vpc-default::subnet-default-a&quot;,
        &quot;vpc-default::subnet-default-b&quot;,
      ],
      securityGroups: [&quot;sg::vpc-default::default&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcConnector"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppRunner"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">VpcConnectorName</span>: <span class="hljs-string">"connector"</span>,
      <span class="hljs-title class_">VpcConnectorRevision</span>: <span class="hljs-number">1</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"vpc-default::subnet-default-a"</span>,
        <span class="hljs-string">"vpc-default::subnet-default-b"</span>,
      ],
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::vpc-default::default"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apprunner/interfaces/createvpcconnectorcommandinput.html">CreateVpcConnectorCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/SecurityGroup.md">EC2 SecurityGroup</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc list -t AppRunner::VpcConnector
" style="position: relative;">gc list -t AppRunner::VpcConnector
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::VpcConnector from aws                                               │
├──────────────────────────────────────────────────────────────────────────────────┤
│ name: connector                                                                  │
│ managedByUs: Yes                                                                 │
│ live:                                                                            │
│   CreatedAt: 2022-11-01T22:49:21.000Z                                            │
│   SecurityGroups:                                                                │
│     - &quot;sg-4e82a670&quot;                                                              │
│   Status: ACTIVE                                                                 │
│   Subnets:                                                                       │
│     - &quot;subnet-b80a4ff5&quot;                                                          │
│     - &quot;subnet-df1ea980&quot;                                                          │
│   VpcConnectorArn: arn:aws:apprunner:us-east-1:840541460064:vpcconnector/connec… │
│   VpcConnectorName: connector                                                    │
│   VpcConnectorRevision: 1                                                        │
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
│       Value: connector                                                           │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├─────────────────────────┬───────────────────────────────────────────────────────┤
│ AppRunner::VpcConnector │ connector                                             │
└─────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t AppRunner::VpcConnector&quot; executed in 4s, 105 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::VpcConnector from aws                                               │
├──────────────────────────────────────────────────────────────────────────────────┤
│ name: connector                                                                  │
│ managedByUs: Yes                                                                 │
│ live:                                                                            │
│   CreatedAt: 2022-11-01T22:49:21.000Z                                            │
│   SecurityGroups:                                                                │
│     - "sg-4e82a670"                                                              │
│   Status: ACTIVE                                                                 │
│   Subnets:                                                                       │
│     - "subnet-b80a4ff5"                                                          │
│     - "subnet-df1ea980"                                                          │
│   VpcConnectorArn: arn:aws:apprunner:us-east-1:840541460064:vpcconnector/connec… │
│   VpcConnectorName: connector                                                    │
│   VpcConnectorRevision: 1                                                        │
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
│       Value: connector                                                           │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├─────────────────────────┬───────────────────────────────────────────────────────┤
│ AppRunner::VpcConnector │ connector                                             │
└─────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t AppRunner::VpcConnector" executed in 4s, 105 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
