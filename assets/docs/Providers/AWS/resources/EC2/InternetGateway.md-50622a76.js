// docs/Providers/AWS/resources/EC2/InternetGateway.md
var frontmatter = {
	"id": "InternetGateway",
	"title": "Internet Gateway"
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
var contentHtml = `<h1 id="internet-gateway">Internet Gateway</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html">Internet Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Vpc&quot;,
    group: &quot;EC2&quot;,
    name: &quot;vpc&quot;,
    properties: ({}) => ({
      CidrBlock: &quot;192.168.0.0/16&quot;,
    }),
  },
  {
    type: &quot;InternetGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;internet-gateway&quot;,
    dependencies: () => ({
      vpc: &quot;vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"192.168.0.0/16"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"InternetGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"internet-gateway"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createinternetgatewaycommandinput.html">CreateInternetGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the internet gateway with the <em>InternetGateway</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t InternetGateway
" style="position: relative;">gc l -t InternetGateway
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::InternetGateway from aws                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                      │
│ managedByUs: NO                                                                    │
│ live:                                                                              │
│   Attachments:                                                                     │
│     - State: available                                                             │
│       VpcId: vpc-faff3987                                                          │
│   InternetGatewayId: igw-0b24ea870a58035dc                                         │
│   OwnerId: 840541460064                                                            │
│   Tags:                                                                            │
│     - Key: Name                                                                    │
│       Value: default                                                               │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc                                                               │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   Attachments:                                                                     │
│     - State: available                                                             │
│       VpcId: vpc-021c0573712bc7d11                                                 │
│   InternetGatewayId: igw-060ff7dec3ace6893                                         │
│   OwnerId: 840541460064                                                            │
│   Tags:                                                                            │
│     - Key: Environment                                                             │
│       Value: development                                                           │
│     - Key: Name                                                                    │
│       Value: inspection-vpc                                                        │
│     - Key: Owner                                                                   │
│       Value: user                                                                  │
│     - Key: Provisioner                                                             │
│       Value: terraform                                                             │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::InternetGateway │ default                                                    │
│                      │ inspection-vpc                                             │
└──────────────────────┴────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::InternetGateway&quot; executed in 5s, 171 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::InternetGateway from aws                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                      │
│ managedByUs: NO                                                                    │
│ live:                                                                              │
│   Attachments:                                                                     │
│     - State: available                                                             │
│       VpcId: vpc-faff3987                                                          │
│   InternetGatewayId: igw-0b24ea870a58035dc                                         │
│   OwnerId: 840541460064                                                            │
│   Tags:                                                                            │
│     - Key: Name                                                                    │
│       Value: default                                                               │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc                                                               │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   Attachments:                                                                     │
│     - State: available                                                             │
│       VpcId: vpc-021c0573712bc7d11                                                 │
│   InternetGatewayId: igw-060ff7dec3ace6893                                         │
│   OwnerId: 840541460064                                                            │
│   Tags:                                                                            │
│     - Key: Environment                                                             │
│       Value: development                                                           │
│     - Key: Name                                                                    │
│       Value: inspection-vpc                                                        │
│     - Key: Owner                                                                   │
│       Value: user                                                                  │
│     - Key: Provisioner                                                             │
│       Value: terraform                                                             │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::InternetGateway │ default                                                    │
│                      │ inspection-vpc                                             │
└──────────────────────┴────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t EC2::InternetGateway" executed in 5s, 171 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
