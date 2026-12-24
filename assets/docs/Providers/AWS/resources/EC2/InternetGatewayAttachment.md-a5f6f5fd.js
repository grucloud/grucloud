// docs/Providers/AWS/resources/EC2/InternetGatewayAttachment.md
var frontmatter = {
	"id": "InternetGatewayAttachment",
	"title": "Internet Gateway Attachment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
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
var contentHtml = `<h1 id="internet-gateway-attachment">Internet Gateway Attachment</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html">Internet Gateway Attachment</a></p>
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
  },
  {
    type: &quot;InternetGatewayAttachment&quot;,
    group: &quot;EC2&quot;,
    dependencies: () => ({
      vpc: &quot;vpc&quot;,
      internetGateway: &quot;internet-gateway&quot;,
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
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"InternetGatewayAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc"</span>,
      <span class="hljs-attr">internetGateway</span>: <span class="hljs-string">"internet-gateway"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Vpc/vpc-all">vpc</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
<li><a href="./InternetGateway.md">InternetGateway</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the internet gateway attachments with the <code>EC2::InternetGatewayAttachment</code> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::InternetGatewayAttachment
" style="position: relative;">gc l -t EC2::InternetGatewayAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::InternetGatewayAttachment from aws                                                    │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: ig-attach::ig::vpc-ec2-example                                                         │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   InternetGatewayId: igw-0e01961b98c435457                                                   │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├────────────────────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::InternetGatewayAttachment │ ig-attach::ig::vpc-ec2-example                             │
└────────────────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::InternetGatewayAttachment&quot; executed in 7s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::InternetGatewayAttachment from aws                                                    │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: ig-attach::ig::vpc-ec2-example                                                         │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   InternetGatewayId: igw-0e01961b98c435457                                                   │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├────────────────────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::InternetGatewayAttachment │ ig-attach::ig::vpc-ec2-example                             │
└────────────────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::InternetGatewayAttachment" executed in 7s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
