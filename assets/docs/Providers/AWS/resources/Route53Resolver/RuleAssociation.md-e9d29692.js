// docs/Providers/AWS/resources/Route53Resolver/RuleAssociation.md
var frontmatter = {
	"id": "RuleAssociation",
	"title": "Rule Association"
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
var contentHtml = `<h1 id="rule-association">Rule Association</h1>
<p>Provides <a href="https://console.aws.amazon.com/route53resolver/home/outbound-endpoints#/rules">Route53 Resolver Rule Association</a></p>
<h2 id="examples">Examples</h2>
<p>Create a Route53 Resolver Rule Association:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RuleAssociation&quot;,
    group: &quot;Route53Resolver&quot;,
    dependencies: ({}) => ({
      resolverRule: &quot;root-env&quot;,
      vpc: &quot;dns_vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RuleAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Resolver"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resolverRule</span>: <span class="hljs-string">"root-env"</span>,
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"dns_vpc"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53resolver/interfaces/associateresolverrulecommandinput.html">AssociateResolverRuleCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Rule.md">Rule</a></li>
<li><a href="../EC2/Vpc.md">Vpc</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the rule associations with the <strong>Route53Resolver::RuleAssociation</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53Resolver::RuleAssociation
" style="position: relative;">gc list -t Route53Resolver::RuleAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 3 Route53Resolver::RuleAssociation from aws                              │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::Internet Resolver::vpc-default                         │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Id: rslvr-autodefined-assoc-vpc-faff3987-internet-resolver             │
│   Name: System Rule Association                                          │
│   ResolverRuleId: rslvr-autodefined-rr-internet-resolver                 │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-faff3987                                                    │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::Internet Resolver::vpc-resolver-endpoint               │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Id: rslvr-autodefined-assoc-vpc-088337cb2237bd252-internet-resolver    │
│   Name: System Rule Association                                          │
│   ResolverRuleId: rslvr-autodefined-rr-internet-resolver                 │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-088337cb2237bd252                                           │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::my-rule::vpc-resolver-endpoint                         │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Id: rslvr-rrassoc-abc1851ff39a4ea39                                    │
│   Name: -                                                                │
│   ResolverRuleId: rslvr-rr-87420ef83c7a4f078                             │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-088337cb2237bd252                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├──────────────────────────────────┬──────────────────────────────────────┤
│ Route53Resolver::RuleAssociation │ rule-assoc::Internet Resolver::vpc-… │
│                                  │ rule-assoc::Internet Resolver::vpc-… │
│                                  │ rule-assoc::my-rule::vpc-resolver-e… │
└──────────────────────────────────┴──────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc list -t Route53Resolver::RuleAssociation&quot; executed in 5s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 3 Route53Resolver::RuleAssociation from aws                              │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::Internet Resolver::vpc-default                         │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Id: rslvr-autodefined-assoc-vpc-faff3987-internet-resolver             │
│   Name: System Rule Association                                          │
│   ResolverRuleId: rslvr-autodefined-rr-internet-resolver                 │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-faff3987                                                    │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::Internet Resolver::vpc-resolver-endpoint               │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Id: rslvr-autodefined-assoc-vpc-088337cb2237bd252-internet-resolver    │
│   Name: System Rule Association                                          │
│   ResolverRuleId: rslvr-autodefined-rr-internet-resolver                 │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-088337cb2237bd252                                           │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: rule-assoc::my-rule::vpc-resolver-endpoint                         │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Id: rslvr-rrassoc-abc1851ff39a4ea39                                    │
│   Name: -                                                                │
│   ResolverRuleId: rslvr-rr-87420ef83c7a4f078                             │
│   Status: COMPLETE                                                       │
│   StatusMessage:                                                         │
│   VPCId: vpc-088337cb2237bd252                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├──────────────────────────────────┬──────────────────────────────────────┤
│ Route53Resolver::RuleAssociation │ rule-assoc::Internet Resolver::vpc-… │
│                                  │ rule-assoc::Internet Resolver::vpc-… │
│                                  │ rule-assoc::my-rule::vpc-resolver-e… │
└──────────────────────────────────┴──────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc list -t Route53Resolver::RuleAssociation" executed in 5s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
