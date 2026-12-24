// docs/Providers/AWS/resources/NetworkFirewall/Policy.md
var frontmatter = {
	"id": "NetworkFirewallPolicy",
	"title": "Policy"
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
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="policy">Policy</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#NetworkFirewallPolicies:">Network Firewall Policy</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;NetworkFirewall&quot;,
    properties: ({ getId }) => ({
      FirewallPolicy: {
        StatefulRuleGroupReferences: [
          {
            ResourceArn: \`\${getId({
              type: &quot;RuleGroup&quot;,
              group: &quot;NetworkFirewall&quot;,
              name: &quot;drop-ssh-between-spokes&quot;,
            })}\`,
          },
          {
            ResourceArn: \`\${getId({
              type: &quot;RuleGroup&quot;,
              group: &quot;NetworkFirewall&quot;,
              name: &quot;block-domains&quot;,
            })}\`,
          },
        ],
        StatelessDefaultActions: [&quot;aws:forward_to_sfe&quot;],
        StatelessFragmentDefaultActions: [&quot;aws:forward_to_sfe&quot;],
        StatelessRuleGroupReferences: [
          {
            Priority: 20,
            ResourceArn: \`\${getId({
              type: &quot;RuleGroup&quot;,
              group: &quot;NetworkFirewall&quot;,
              name: &quot;drop-icmp&quot;,
            })}\`,
          },
        ],
      },
      FirewallPolicyName: &quot;firewall-policy&quot;,
    }),
    dependencies: () => ({
      ruleGroups: [&quot;block-domains&quot;, &quot;drop-icmp&quot;, &quot;drop-ssh-between-spokes&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">FirewallPolicy</span>: {
        <span class="hljs-title class_">StatefulRuleGroupReferences</span>: [
          {
            <span class="hljs-title class_">ResourceArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"RuleGroup"</span>,
              group: <span class="hljs-string">"NetworkFirewall"</span>,
              name: <span class="hljs-string">"drop-ssh-between-spokes"</span>,
            })}</span>\`</span>,
          },
          {
            <span class="hljs-title class_">ResourceArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"RuleGroup"</span>,
              group: <span class="hljs-string">"NetworkFirewall"</span>,
              name: <span class="hljs-string">"block-domains"</span>,
            })}</span>\`</span>,
          },
        ],
        <span class="hljs-title class_">StatelessDefaultActions</span>: [<span class="hljs-string">"aws:forward_to_sfe"</span>],
        <span class="hljs-title class_">StatelessFragmentDefaultActions</span>: [<span class="hljs-string">"aws:forward_to_sfe"</span>],
        <span class="hljs-title class_">StatelessRuleGroupReferences</span>: [
          {
            <span class="hljs-title class_">Priority</span>: <span class="hljs-number">20</span>,
            <span class="hljs-title class_">ResourceArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"RuleGroup"</span>,
              group: <span class="hljs-string">"NetworkFirewall"</span>,
              name: <span class="hljs-string">"drop-icmp"</span>,
            })}</span>\`</span>,
          },
        ],
      },
      <span class="hljs-title class_">FirewallPolicyName</span>: <span class="hljs-string">"firewall-policy"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">ruleGroups</span>: [<span class="hljs-string">"block-domains"</span>, <span class="hljs-string">"drop-icmp"</span>, <span class="hljs-string">"drop-ssh-between-spokes"</span>],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-network-firewall/interfaces/createfirewallpolicycommandinput.html">CreateFirewallPolicyCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./RuleGroup.md">RuleGroup</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Firewall.md">Firewall</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkFirewall::Policy
" style="position: relative;">gc l -t NetworkFirewall::Policy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::Policy from aws                                                 │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: firewall-policy                                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   FirewallPolicy:                                                                  │
│     StatefulRuleGroupReferences:                                                   │
│       -                                                                            │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rul… │
│       -                                                                            │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rul… │
│     StatelessDefaultActions:                                                       │
│       - &quot;aws:forward_to_sfe&quot;                                                       │
│     StatelessFragmentDefaultActions:                                               │
│       - &quot;aws:forward_to_sfe&quot;                                                       │
│     StatelessRuleGroupReferences:                                                  │
│       - Priority: 20                                                               │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateless-ru… │
│   ConsumedStatefulRuleCapacity: 200                                                │
│   ConsumedStatelessRuleCapacity: 1                                                 │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   FirewallPolicyArn: arn:aws:network-firewall:us-east-1:840541460064:firewall-pol… │
│   FirewallPolicyId: ed6eb3ad-c102-48ff-abde-1381eb0ac7c6                           │
│   FirewallPolicyName: firewall-policy                                              │
│   FirewallPolicyStatus: ACTIVE                                                     │
│   LastModifiedTime: 2022-05-03T22:37:29.883Z                                       │
│   NumberOfAssociations: 1                                                          │
│   Tags: []                                                                         │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────┬─────────────────────────────────────────────────────────┤
│ NetworkFirewall::Policy │ firewall-policy                                         │
└─────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkFirewall::Policy&quot; executed in 7s, 171 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::Policy from aws                                                 │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: firewall-policy                                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   FirewallPolicy:                                                                  │
│     StatefulRuleGroupReferences:                                                   │
│       -                                                                            │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rul… │
│       -                                                                            │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rul… │
│     StatelessDefaultActions:                                                       │
│       - "aws:forward_to_sfe"                                                       │
│     StatelessFragmentDefaultActions:                                               │
│       - "aws:forward_to_sfe"                                                       │
│     StatelessRuleGroupReferences:                                                  │
│       - Priority: 20                                                               │
│         ResourceArn: arn:aws:network-firewall:us-east-1:840541460064:stateless-ru… │
│   ConsumedStatefulRuleCapacity: 200                                                │
│   ConsumedStatelessRuleCapacity: 1                                                 │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   FirewallPolicyArn: arn:aws:network-firewall:us-east-1:840541460064:firewall-pol… │
│   FirewallPolicyId: ed6eb3ad-c102-48ff-abde-1381eb0ac7c6                           │
│   FirewallPolicyName: firewall-policy                                              │
│   FirewallPolicyStatus: ACTIVE                                                     │
│   LastModifiedTime: 2022-05-03T22:37:29.883Z                                       │
│   NumberOfAssociations: 1                                                          │
│   Tags: []                                                                         │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────┬─────────────────────────────────────────────────────────┤
│ NetworkFirewall::Policy │ firewall-policy                                         │
└─────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkFirewall::Policy" executed in 7s, 171 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
