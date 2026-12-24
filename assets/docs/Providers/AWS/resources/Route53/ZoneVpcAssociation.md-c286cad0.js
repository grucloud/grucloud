// docs/Providers/AWS/resources/Route53/ZoneVpcAssociation.md
var frontmatter = {
	"id": "ZoneVpcAssociation",
	"title": "Zone Vpc Association"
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
var contentHtml = `<h1 id="zone-vpc-association">Zone Vpc Association</h1>
<p>Provides a <a href="https://console.aws.amazon.com/route53/v2/home#Dashboard">Hosted Zone Vpc Association</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ZoneVpcAssociation&quot;,
    group: &quot;Route53&quot;,
    dependencies: ({}) => ({
      hostedZone: &quot;test.grucloud.org.&quot;,
      vpc: &quot;vpc-dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ZoneVpcAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">hostedZone</span>: <span class="hljs-string">"test.grucloud.org."</span>,
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-dev"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Route53/vpc-association-authorization">vpc-association-authorization</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Route53/hostedzone-private">hosted zone private</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-samples/hub-and-spoke-with-shared-services-vpc-terraform">hub-and-spoke-with-shared-services-vpc-terraform</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route-53/interfaces/associatevpcwithhostedzonecommandinput.html">AssociateVPCWithHostedZoneCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./HostedZone.md">Route53 Hosted Zone</a></li>
<li><a href="../EC2/Vpc.md">EC2 Vpc</a></li>
</ul>
<h2 id="list">List</h2>
<p>list the hosted zones with the <strong>Route53::ZoneVpcAssociation</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53::ZoneVpcAssociation
" style="position: relative;">gc list -t Route53::ZoneVpcAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-east-2 region-dev-B
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::ZoneVpcAssociation from aws-primary                      │
├─────────────────────────────────────────────────────────────────────┤
│ name: zone-assoc::test.grucloud.org.::vpc-hostedzone                │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   Name: test.grucloud.org.                                          │
│   Owner:                                                            │
│     OwningAccount: 840541460064                                     │
│   VPC:                                                              │
│     VPCId: vpc-0f232d259438ea26a                                    │
│     VPCRegion: us-east-1                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::ZoneVpcAssociation from aws-secondary                    │
├─────────────────────────────────────────────────────────────────────┤
│ name: zone-assoc::test.grucloud.org.::vpc-dev                       │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   Name: test.grucloud.org.                                          │
│   Owner:                                                            │
│     OwningAccount: 840541460064                                     │
│   VPC:                                                              │
│     VPCId: vpc-0b571fb392d22a886                                    │
│     VPCRegion: us-east-2                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                        │
├─────────────────────────────┬──────────────────────────────────────┤
│ Route53::ZoneVpcAssociation │ zone-assoc::test.grucloud.org.::vpc… │
└─────────────────────────────┴──────────────────────────────────────┘
Provider: aws-secondary
┌────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                      │
├─────────────────────────────┬──────────────────────────────────────┤
│ Route53::ZoneVpcAssociation │ zone-assoc::test.grucloud.org.::vpc… │
└─────────────────────────────┴──────────────────────────────────────┘
2 resources, 2 types, 2 providers
Command &quot;gc list -t Route53::ZoneVpcAssociation&quot; executed in 8s, 117 MB
" style="position: relative;">Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-east-2 region-dev-B
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::ZoneVpcAssociation from aws-primary                      │
├─────────────────────────────────────────────────────────────────────┤
│ name: zone-assoc::test.grucloud.org.::vpc-hostedzone                │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   Name: test.grucloud.org.                                          │
│   Owner:                                                            │
│     OwningAccount: 840541460064                                     │
│   VPC:                                                              │
│     VPCId: vpc-0f232d259438ea26a                                    │
│     VPCRegion: us-east-1                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::ZoneVpcAssociation from aws-secondary                    │
├─────────────────────────────────────────────────────────────────────┤
│ name: zone-assoc::test.grucloud.org.::vpc-dev                       │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   Name: test.grucloud.org.                                          │
│   Owner:                                                            │
│     OwningAccount: 840541460064                                     │
│   VPC:                                                              │
│     VPCId: vpc-0b571fb392d22a886                                    │
│     VPCRegion: us-east-2                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                        │
├─────────────────────────────┬──────────────────────────────────────┤
│ Route53::ZoneVpcAssociation │ zone-assoc::test.grucloud.org.::vpc… │
└─────────────────────────────┴──────────────────────────────────────┘
Provider: aws-secondary
┌────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                      │
├─────────────────────────────┬──────────────────────────────────────┤
│ Route53::ZoneVpcAssociation │ zone-assoc::test.grucloud.org.::vpc… │
└─────────────────────────────┴──────────────────────────────────────┘
2 resources, 2 types, 2 providers
Command "gc list -t Route53::ZoneVpcAssociation" executed in 8s, 117 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
