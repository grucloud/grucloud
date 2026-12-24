// docs/Providers/AWS/resources/EC2/EgressOnlyInternetGateway.md
var frontmatter = {
	"id": "EgressOnlyInternetGateway",
	"title": "Egress Only Internet Gateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="egress-only-internet-gateway">Egress Only Internet Gateway</h1>
<p>Provides an <a href="https://console.aws.amazon.com/vpc/home?#EgressOnlyInternetGateways:">Internet Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EgressOnlyInternetGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;my-eigw&quot;,
    dependencies: ({}) => ({
      vpc: &quot;eoigw-vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EgressOnlyInternetGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-eigw"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"eoigw-vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/egress-only-internet-gateway">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-samples/aws-network-hub-for-terraform</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/modules/createegressonlyinternetgatewayrequest.html">CreateEgressOnlyInternetGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the egress internet gateway with the <em>EgressOnlyInternetGateway</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EgressOnlyInternetGateway
" style="position: relative;">gc l -t EgressOnlyInternetGateway
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::EgressOnlyInternetGateway from aws                              │
├────────────────────────────────────────────────────────────────────────┤
│ name: my-eigw                                                          │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   Attachments:                                                         │
│     - State: attached                                                  │
│       VpcId: vpc-0a59a82528585ac3a                                     │
│   EgressOnlyInternetGatewayId: eigw-0716031adb54c7170                  │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: egress-only-internet-gateway                              │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: Name                                                        │
│       Value: my-eigw                                                   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────────────────┬──────────────────────────────────────┤
│ EC2::EgressOnlyInternetGateway │ my-eigw                              │
└────────────────────────────────┴──────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EgressOnlyInternetGateway&quot; executed in 7s, 173 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::EgressOnlyInternetGateway from aws                              │
├────────────────────────────────────────────────────────────────────────┤
│ name: my-eigw                                                          │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   Attachments:                                                         │
│     - State: attached                                                  │
│       VpcId: vpc-0a59a82528585ac3a                                     │
│   EgressOnlyInternetGatewayId: eigw-0716031adb54c7170                  │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: egress-only-internet-gateway                              │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: Name                                                        │
│       Value: my-eigw                                                   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────────────────┬──────────────────────────────────────┤
│ EC2::EgressOnlyInternetGateway │ my-eigw                              │
└────────────────────────────────┴──────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EgressOnlyInternetGateway" executed in 7s, 173 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
