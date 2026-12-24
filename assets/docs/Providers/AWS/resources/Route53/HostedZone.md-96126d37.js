// docs/Providers/AWS/resources/Route53/HostedZone.md
var frontmatter = {
	"id": "HostedZone",
	"title": "Hosted Zone"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Simple HostedZone",
			"id": "simple-hosted-zone",
			"level": 3,
			"children": []
		}, {
			"value": "Private HostedZone",
			"id": "private-hosted-zone",
			"level": 3,
			"children": []
		}]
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="hosted-zone">Hosted Zone</h1>
<p>Provides a <a href="https://console.aws.amazon.com/route53/v2/home#Dashboard">Route53 Hosted Zone</a></p>
<p>Add one or more records with the <a href="./Record.md">Route53 Record</a> resource.</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-hosted-zone">Simple HostedZone</h3>
<p>Create a HostedZone with a Route53Domain as a dependency to update automatically the DNS servers.</p>
<pre><code class="language-js hljs" data-code="const domainName = &quot;mydomain.com&quot;;

exports.createResources = () => [
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    properties: ({}) => ({
      Name: domainName,
    }),
    dependencies: ({}) => ({
      domain: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Domain&quot;,
    group: &quot;Route53Domains&quot;,
    name: domainName,
    readOnly: true,
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> domainName = <span class="hljs-string">"mydomain.com"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: domainName,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Domain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Domains"</span>,
    <span class="hljs-attr">name</span>: domainName,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
  },
];
</code></pre>
<h3 id="private-hosted-zone">Private HostedZone</h3>
<p>Create a private HostedZone associated to a VPC</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Vpc&quot;,
    group: &quot;EC2&quot;,
    name: &quot;vpc-hostedzone&quot;,
    properties: ({}) => ({
      CidrBlock: &quot;10.0.0.0/16&quot;,
    }),
  },
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    properties: ({}) => ({
      Name: &quot;test.grucloud.org.&quot;,
    }),
    dependencies: ({}) => ({
      domain: &quot;grucloud.org&quot;,
      vpc: &quot;vpc-hostedzone&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"vpc-hostedzone"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"test.grucloud.org."</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-hostedzone"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudFront/website-https">https static website </a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Route53/dns-record-ip-address">A record and hosted zone </a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/hostedzone-private">private hosted zone associated with one VPC</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route-53/interfaces/createhostedzonecommandinput.html">CreateHostedZoneCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Route53Domains/Domain.md">Route53 Domain</a></li>
<li><a href="../EC2/Vpc.md">EC2 Vpc</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Record.md">Route53 Record</a></li>
</ul>
<h2 id="list">List</h2>
<p>list the hosted zones with the <strong>Route53::HostedZone</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53::HostedZone
" style="position: relative;">gc list -t Route53::HostedZone
</code></pre>
<pre><code class="language-txt hljs" data-code="┌─────────────────────────────────────────────────────────────────────────┐
│ 1 Route53::HostedZone from aws                                          │
├─────────────────────────────────────────────────────────────────────────┤
│ name: test.grucloud.org.                                                │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   Id: /hostedzone/Z096960312EGF3ADWBJ12                                 │
│   Name: test.grucloud.org.                                              │
│   CallerReference: 64229059-7c56-488e-a785-924222770bfd                 │
│   Config:                                                               │
│     Comment:                                                            │
│     PrivateZone: true                                                   │
│   ResourceRecordSetCount: 2                                             │
│   Tags: []                                                              │
│   RecordSet:                                                            │
│     - Name: test.grucloud.org.                                          │
│       Type: NS                                                          │
│       TTL: 172800                                                       │
│       ResourceRecords:                                                  │
│         - Value: ns-1536.awsdns-00.co.uk.                               │
│         - Value: ns-0.awsdns-00.com.                                    │
│         - Value: ns-1024.awsdns-00.org.                                 │
│         - Value: ns-512.awsdns-00.net.                                  │
│     - Name: test.grucloud.org.                                          │
│       Type: SOA                                                         │
│       TTL: 900                                                          │
│       ResourceRecords:                                                  │
│         - Value: ns-1536.awsdns-00.co.uk. awsdns-hostmaster.amazon.com… │
│   VpcAssociations:                                                      │
│     - VPCId: vpc-09d82ceb6fcd32e22                                      │
│       Owner:                                                            │
│         OwningAccount: 840541460064                                     │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

" style="position: relative;">┌─────────────────────────────────────────────────────────────────────────┐
│ 1 Route53::HostedZone from aws                                          │
├─────────────────────────────────────────────────────────────────────────┤
│ name: test.grucloud.org.                                                │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   Id: /hostedzone/Z096960312EGF3ADWBJ12                                 │
│   Name: test.grucloud.org.                                              │
│   CallerReference: 64229059-7c56-488e-a785-924222770bfd                 │
│   Config:                                                               │
│     Comment:                                                            │
│     PrivateZone: true                                                   │
│   ResourceRecordSetCount: 2                                             │
│   Tags: []                                                              │
│   RecordSet:                                                            │
│     - Name: test.grucloud.org.                                          │
│       Type: NS                                                          │
│       TTL: 172800                                                       │
│       ResourceRecords:                                                  │
│         - Value: ns-1536.awsdns-00.co.uk.                               │
│         - Value: ns-0.awsdns-00.com.                                    │
│         - Value: ns-1024.awsdns-00.org.                                 │
│         - Value: ns-512.awsdns-00.net.                                  │
│     - Name: test.grucloud.org.                                          │
│       Type: SOA                                                         │
│       TTL: 900                                                          │
│       ResourceRecords:                                                  │
│         - Value: ns-1536.awsdns-00.co.uk. awsdns-hostmaster.amazon.com… │
│   VpcAssociations:                                                      │
│     - VPCId: vpc-09d82ceb6fcd32e22                                      │
│       Owner:                                                            │
│         OwningAccount: 840541460064                                     │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
