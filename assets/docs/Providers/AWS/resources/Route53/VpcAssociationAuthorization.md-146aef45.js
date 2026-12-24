// docs/Providers/AWS/resources/Route53/VpcAssociationAuthorization.md
var frontmatter = {
	"id": "VpcAssociationAuthorization",
	"title": "Vpc Association Authorization"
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
var contentHtml = `<h1 id="vpc-association-authorization">Vpc Association Authorization</h1>
<p>Provides a <a href="https://console.aws.amazon.com/route53/v2/home#Dashboard">Vpc Association Authorization</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcAssociationAuthorization&quot;,
    group: &quot;Route53&quot;,
    dependencies: ({}) => ({
      hostedZone: &quot;test.grucloud.org.&quot;,
      vpc: &quot;vpc-dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcAssociationAuthorization"</span>,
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
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route-53/interfaces/createvpcassociationauthorizationcommandinput.html">CreateVPCAssociationAuthorizationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./HostedZone.md">Route53 Hosted Zone</a></li>
<li><a href="../EC2/Vpc.md">Vpc</a></li>
</ul>
<h2 id="list">List</h2>
<p>list the hosted zones with the <strong>Route53::VpcAssociationAuthorization</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53::VpcAssociationAuthorization
" style="position: relative;">gc list -t Route53::VpcAssociationAuthorization
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-east-2 region-dev-B
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::VpcAssociationAuthorization from aws-primary             │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpc-assoc-auth::test.grucloud.org.::vpc-dev                   │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   VPC:                                                              │
│     VPCRegion: us-east-2                                            │
│     VPCId: vpc-0b571fb392d22a886                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                        │
├──────────────────────────────────────┬─────────────────────────────┤
│ Route53::VpcAssociationAuthorization │ vpc-assoc-auth::test.grucl… │
└──────────────────────────────────────┴─────────────────────────────┘
Provider: aws-secondary
┌────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                      │
└────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t Route53::VpcAssociationAuthorization&quot; executed in 7s, 117 MB
" style="position: relative;">Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-east-2 region-dev-B
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────┐
│ 1 Route53::VpcAssociationAuthorization from aws-primary             │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpc-assoc-auth::test.grucloud.org.::vpc-dev                   │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   HostedZoneId: Z04103032BNI0JXUAGS82                               │
│   VPC:                                                              │
│     VPCRegion: us-east-2                                            │
│     VPCId: vpc-0b571fb392d22a886                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                        │
├──────────────────────────────────────┬─────────────────────────────┤
│ Route53::VpcAssociationAuthorization │ vpc-assoc-auth::test.grucl… │
└──────────────────────────────────────┴─────────────────────────────┘
Provider: aws-secondary
┌────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                      │
└────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t Route53::VpcAssociationAuthorization" executed in 7s, 117 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
