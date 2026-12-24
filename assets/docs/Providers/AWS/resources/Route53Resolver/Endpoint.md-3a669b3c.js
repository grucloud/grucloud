// docs/Providers/AWS/resources/Route53Resolver/Endpoint.md
var frontmatter = {
	"id": "Endpoint",
	"title": "Endpoint"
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
var contentHtml = `<h1 id="endpoint">Endpoint</h1>
<p>Provides Route53 Resolver <a href="https://console.aws.amazon.com/route53resolver/home/inbound-endpoints">Inbound Endpoint</a> and <a href="https://console.aws.amazon.com/route53resolver/home/outbound-endpoints">Outbound Endpoint</a></p>
<h2 id="examples">Examples</h2>
<p>Create a Route53 Resolver Endpoint:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Endpoint&quot;,
    group: &quot;Route53Resolver&quot;,
    properties: ({ getId }) => ({
      Direction: &quot;OUTBOUND&quot;,
      Name: &quot;endpoint&quot;,
      IpAddresses: [
        {
          SubnetId: \`\${getId({
            type: &quot;Subnet&quot;,
            group: &quot;EC2&quot;,
            name: &quot;vpc-resolver-endpoint::subnet-1&quot;,
          })}\`,
        },
        {
          SubnetId: \`\${getId({
            type: &quot;Subnet&quot;,
            group: &quot;EC2&quot;,
            name: &quot;vpc-resolver-endpoint::subnet-2&quot;,
          })}\`,
        },
      ],
    }),
    dependencies: ({}) => ({
      securityGroups: [&quot;sg::vpc-resolver-endpoint::dns&quot;],
      subnets: [
        &quot;vpc-resolver-endpoint::subnet-1&quot;,
        &quot;vpc-resolver-endpoint::subnet-2&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Endpoint"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Resolver"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Direction</span>: <span class="hljs-string">"OUTBOUND"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"endpoint"</span>,
      <span class="hljs-title class_">IpAddresses</span>: [
        {
          <span class="hljs-title class_">SubnetId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Subnet"</span>,
            group: <span class="hljs-string">"EC2"</span>,
            name: <span class="hljs-string">"vpc-resolver-endpoint::subnet-1"</span>,
          })}</span>\`</span>,
        },
        {
          <span class="hljs-title class_">SubnetId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Subnet"</span>,
            group: <span class="hljs-string">"EC2"</span>,
            name: <span class="hljs-string">"vpc-resolver-endpoint::subnet-2"</span>,
          })}</span>\`</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::vpc-resolver-endpoint::dns"</span>],
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"vpc-resolver-endpoint::subnet-1"</span>,
        <span class="hljs-string">"vpc-resolver-endpoint::subnet-2"</span>,
      ],
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53Resolver/route53-resolver">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-network-hub-for-terraform">network hub</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-shared-services-vpc-terraform">hub and skope with shared service vpc</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53resolver/interfaces/createresolverendpointcommandinput.html">CreateResolverEndpointCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">SecurityGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Rule.md">Route53 Resolver Rule</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53Resolver::Endpoint</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53Resolver::Endpoint
" style="position: relative;">gc list -t Route53Resolver::Endpoint
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Route53Resolver::Endpoint from aws                                     │
├──────────────────────────────────────────────────────────────────────────┤
│ name: endpoint                                                           │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1:840541460064:resolver-endpoint… │
│   CreationTime: 2022-06-24T10:03:59.084517Z                              │
│   CreatorRequestId: grucloud-Fri Jun 24 2022 12:03:56 GMT+0200 (Central… │
│   Direction: OUTBOUND                                                    │
│   HostVPCId: vpc-088337cb2237bd252                                       │
│   Id: rslvr-out-345b5ada2e544ff18                                        │
│   IpAddressCount: 2                                                      │
│   ModificationTime: 2022-06-24T10:05:39.684Z                             │
│   Name: endpoint                                                         │
│   SecurityGroupIds:                                                      │
│     - &quot;sg-0213123caec9f72c7&quot;                                             │
│   Status: OPERATIONAL                                                    │
│   StatusMessage: This Resolver Endpoint is operational.                  │
│   IpAddresses:                                                           │
│     - CreationTime: 2022-06-24T10:03:59.085972Z                          │
│       Ip: 10.0.0.150                                                     │
│       IpId: rni-14a4b8deb01f4d70b                                        │
│       ModificationTime: 2022-06-24T10:05:39.684Z                         │
│       Status: ATTACHED                                                   │
│       StatusMessage: This IP address is operational.                     │
│       SubnetId: subnet-010a99494359f8947                                 │
│     - CreationTime: 2022-06-24T10:03:59.090503Z                          │
│       Ip: 10.0.1.121                                                     │
│       IpId: rni-661732aedf2c45e29                                        │
│       ModificationTime: 2022-06-24T10:05:39.660Z                         │
│       Status: ATTACHED                                                   │
│       StatusMessage: This IP address is operational.                     │
│       SubnetId: subnet-0eb0283d9477cd399                                 │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: route53-resolver                                            │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: endpoint                                                    │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────┬─────────────────────────────────────────────┤
│ Route53Resolver::Endpoint │ endpoint                                    │
└───────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53Resolver::Endpoint&quot; executed in 5s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Route53Resolver::Endpoint from aws                                     │
├──────────────────────────────────────────────────────────────────────────┤
│ name: endpoint                                                           │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1:840541460064:resolver-endpoint… │
│   CreationTime: 2022-06-24T10:03:59.084517Z                              │
│   CreatorRequestId: grucloud-Fri Jun 24 2022 12:03:56 GMT+0200 (Central… │
│   Direction: OUTBOUND                                                    │
│   HostVPCId: vpc-088337cb2237bd252                                       │
│   Id: rslvr-out-345b5ada2e544ff18                                        │
│   IpAddressCount: 2                                                      │
│   ModificationTime: 2022-06-24T10:05:39.684Z                             │
│   Name: endpoint                                                         │
│   SecurityGroupIds:                                                      │
│     - "sg-0213123caec9f72c7"                                             │
│   Status: OPERATIONAL                                                    │
│   StatusMessage: This Resolver Endpoint is operational.                  │
│   IpAddresses:                                                           │
│     - CreationTime: 2022-06-24T10:03:59.085972Z                          │
│       Ip: 10.0.0.150                                                     │
│       IpId: rni-14a4b8deb01f4d70b                                        │
│       ModificationTime: 2022-06-24T10:05:39.684Z                         │
│       Status: ATTACHED                                                   │
│       StatusMessage: This IP address is operational.                     │
│       SubnetId: subnet-010a99494359f8947                                 │
│     - CreationTime: 2022-06-24T10:03:59.090503Z                          │
│       Ip: 10.0.1.121                                                     │
│       IpId: rni-661732aedf2c45e29                                        │
│       ModificationTime: 2022-06-24T10:05:39.660Z                         │
│       Status: ATTACHED                                                   │
│       StatusMessage: This IP address is operational.                     │
│       SubnetId: subnet-0eb0283d9477cd399                                 │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: route53-resolver                                            │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: endpoint                                                    │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────┬─────────────────────────────────────────────┤
│ Route53Resolver::Endpoint │ endpoint                                    │
└───────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53Resolver::Endpoint" executed in 5s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
