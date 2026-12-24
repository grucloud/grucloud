// docs/Providers/AWS/resources/Route53Resolver/Rule.md
var frontmatter = {
	"id": "Rule",
	"title": "Rule"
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
var contentHtml = `<h1 id="rule">Rule</h1>
<p>Provides <a href="https://console.aws.amazon.com/route53resolver/home/outbound-endpoints#/rules">Route53 Resolver Rules</a></p>
<h2 id="examples">Examples</h2>
<p>Create a Route53 Resolver Rule:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Rule&quot;,
    group: &quot;Route53Resolver&quot;,
    properties: ({}) => ({
      DomainName: &quot;network-dev.internal.&quot;,
      Name: &quot;root-env&quot;,
      RuleType: &quot;FORWARD&quot;,
    }),
    dependencies: ({}) => ({
      resolverEndpoint: &quot;Org-Outbound-Resolver-Endpoint&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Rule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Resolver"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DomainName</span>: <span class="hljs-string">"network-dev.internal."</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"root-env"</span>,
      <span class="hljs-title class_">RuleType</span>: <span class="hljs-string">"FORWARD"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resolverEndpoint</span>: <span class="hljs-string">"Org-Outbound-Resolver-Endpoint"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53resolver/interfaces/createresolverrulecommandinput.html">CreateResolverRuleCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Endpoint.md">Endpoint</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./RuleAssociation.md">Route53 Resolver Rule Association</a></li>
<li><a href="../RAM/ResourceAssociation.md">RAM Resource Association</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the rules with the <strong>Route53Resolver::Rule</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53Resolver::Rule
" style="position: relative;">gc list -t Route53Resolver::Rule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 Route53Resolver::Rule from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: Internet Resolver                                                  │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1::autodefined-rule/rslvr-autode… │
│   CreatorRequestId:                                                      │
│   DomainName: .                                                          │
│   Id: rslvr-autodefined-rr-internet-resolver                             │
│   Name: Internet Resolver                                                │
│   OwnerId: Route 53 Resolver                                             │
│   RuleType: RECURSIVE                                                    │
│   ShareStatus: NOT_SHARED                                                │
│   Status: COMPLETE                                                       │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-rule                                                            │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1:840541460064:resolver-rule/rsl… │
│   CreationTime: 2022-06-24T10:05:47.395984Z                              │
│   CreatorRequestId: grucloud-Fri Jun 24 2022 12:05:45 GMT+0200 (Central… │
│   DomainName: internal.grucloud.org.                                     │
│   Id: rslvr-rr-87420ef83c7a4f078                                         │
│   ModificationTime: 2022-06-24T10:05:47.395984Z                          │
│   Name: my-rule                                                          │
│   OwnerId: 840541460064                                                  │
│   ResolverEndpointId: rslvr-out-345b5ada2e544ff18                        │
│   RuleType: FORWARD                                                      │
│   ShareStatus: NOT_SHARED                                                │
│   Status: COMPLETE                                                       │
│   StatusMessage: [Trace id: 1-62b58c7b-0d8761ec44ba804f0e99fb21] Succes… │
│   TargetIps:                                                             │
│     - Ip: 10.0.0.150                                                     │
│       Port: 53                                                           │
│     - Ip: 10.0.1.121                                                     │
│       Port: 53                                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: route53-resolver                                            │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: mykey                                                         │
│       Value: myvalue                                                     │
│     - Key: Name                                                          │
│       Value: my-rule                                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ Route53Resolver::Rule │ Internet Resolver                               │
│                       │ my-rule                                         │
└───────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc list -t Route53Resolver::Rule&quot; executed in 6s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 Route53Resolver::Rule from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: Internet Resolver                                                  │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1::autodefined-rule/rslvr-autode… │
│   CreatorRequestId:                                                      │
│   DomainName: .                                                          │
│   Id: rslvr-autodefined-rr-internet-resolver                             │
│   Name: Internet Resolver                                                │
│   OwnerId: Route 53 Resolver                                             │
│   RuleType: RECURSIVE                                                    │
│   ShareStatus: NOT_SHARED                                                │
│   Status: COMPLETE                                                       │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-rule                                                            │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:route53resolver:us-east-1:840541460064:resolver-rule/rsl… │
│   CreationTime: 2022-06-24T10:05:47.395984Z                              │
│   CreatorRequestId: grucloud-Fri Jun 24 2022 12:05:45 GMT+0200 (Central… │
│   DomainName: internal.grucloud.org.                                     │
│   Id: rslvr-rr-87420ef83c7a4f078                                         │
│   ModificationTime: 2022-06-24T10:05:47.395984Z                          │
│   Name: my-rule                                                          │
│   OwnerId: 840541460064                                                  │
│   ResolverEndpointId: rslvr-out-345b5ada2e544ff18                        │
│   RuleType: FORWARD                                                      │
│   ShareStatus: NOT_SHARED                                                │
│   Status: COMPLETE                                                       │
│   StatusMessage: [Trace id: 1-62b58c7b-0d8761ec44ba804f0e99fb21] Succes… │
│   TargetIps:                                                             │
│     - Ip: 10.0.0.150                                                     │
│       Port: 53                                                           │
│     - Ip: 10.0.1.121                                                     │
│       Port: 53                                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: route53-resolver                                            │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: mykey                                                         │
│       Value: myvalue                                                     │
│     - Key: Name                                                          │
│       Value: my-rule                                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ Route53Resolver::Rule │ Internet Resolver                               │
│                       │ my-rule                                         │
└───────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc list -t Route53Resolver::Rule" executed in 6s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
