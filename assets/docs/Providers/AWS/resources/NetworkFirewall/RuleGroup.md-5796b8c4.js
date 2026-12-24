// docs/Providers/AWS/resources/NetworkFirewall/RuleGroup.md
var frontmatter = {
	"id": "RuleGroup",
	"title": "Rule Group"
};
var toc = { "children": [
	{
		"value": "Sample Code",
		"id": "sample-code",
		"level": 3,
		"children": [{
			"value": "Stateful rule",
			"id": "stateful-rule",
			"level": 4,
			"children": []
		}, {
			"value": "Stateless rule",
			"id": "stateless-rule",
			"level": 4,
			"children": []
		}]
	},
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
var contentHtml = `<h1 id="rule-group">Rule Group</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#NetworkFirewallRuleGroups:">Network Firewall Policy</a></p>
<h3 id="sample-code">Sample Code</h3>
<h4 id="stateful-rule">Stateful rule</h4>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RuleGroup&quot;,
    group: &quot;NetworkFirewall&quot;,
    properties: ({}) => ({
      RuleGroup: {
        RuleVariables: {
          IPSets: {
            HOME_NET: {
              Definition: [&quot;10.11.0.0/16&quot;, &quot;10.12.0.0/16&quot;],
            },
          },
        },
        RulesSource: {
          RulesSourceList: {
            GeneratedRulesType: &quot;DENYLIST&quot;,
            TargetTypes: [&quot;HTTP_HOST&quot;, &quot;TLS_SNI&quot;],
            Targets: [&quot;.twitter.com&quot;, &quot;.facebook.com&quot;],
          },
        },
      },
      Capacity: 100,
      RuleGroupName: &quot;block-domains&quot;,
      Type: &quot;STATEFUL&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RuleGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RuleGroup</span>: {
        <span class="hljs-title class_">RuleVariables</span>: {
          <span class="hljs-title class_">IPSets</span>: {
            <span class="hljs-attr">HOME_NET</span>: {
              <span class="hljs-title class_">Definition</span>: [<span class="hljs-string">"10.11.0.0/16"</span>, <span class="hljs-string">"10.12.0.0/16"</span>],
            },
          },
        },
        <span class="hljs-title class_">RulesSource</span>: {
          <span class="hljs-title class_">RulesSourceList</span>: {
            <span class="hljs-title class_">GeneratedRulesType</span>: <span class="hljs-string">"DENYLIST"</span>,
            <span class="hljs-title class_">TargetTypes</span>: [<span class="hljs-string">"HTTP_HOST"</span>, <span class="hljs-string">"TLS_SNI"</span>],
            <span class="hljs-title class_">Targets</span>: [<span class="hljs-string">".twitter.com"</span>, <span class="hljs-string">".facebook.com"</span>],
          },
        },
      },
      <span class="hljs-title class_">Capacity</span>: <span class="hljs-number">100</span>,
      <span class="hljs-title class_">RuleGroupName</span>: <span class="hljs-string">"block-domains"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"STATEFUL"</span>,
    }),
  },
];
</code></pre>
<h4 id="stateless-rule">Stateless rule</h4>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RuleGroup&quot;,
    group: &quot;NetworkFirewall&quot;,
    properties: ({}) => ({
      RuleGroup: {
        RulesSource: {
          StatelessRulesAndCustomActions: {
            StatelessRules: [
              {
                Priority: 1,
                RuleDefinition: {
                  Actions: [&quot;aws:drop&quot;],
                  MatchAttributes: {
                    Destinations: [
                      {
                        AddressDefinition: &quot;0.0.0.0/0&quot;,
                      },
                    ],
                    Protocols: [1],
                    Sources: [
                      {
                        AddressDefinition: &quot;0.0.0.0/0&quot;,
                      },
                    ],
                  },
                },
              },
            ],
          },
        },
      },
      Capacity: 1,
      RuleGroupName: &quot;drop-icmp&quot;,
      Type: &quot;STATELESS&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RuleGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RuleGroup</span>: {
        <span class="hljs-title class_">RulesSource</span>: {
          <span class="hljs-title class_">StatelessRulesAndCustomActions</span>: {
            <span class="hljs-title class_">StatelessRules</span>: [
              {
                <span class="hljs-title class_">Priority</span>: <span class="hljs-number">1</span>,
                <span class="hljs-title class_">RuleDefinition</span>: {
                  <span class="hljs-title class_">Actions</span>: [<span class="hljs-string">"aws:drop"</span>],
                  <span class="hljs-title class_">MatchAttributes</span>: {
                    <span class="hljs-title class_">Destinations</span>: [
                      {
                        <span class="hljs-title class_">AddressDefinition</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
                      },
                    ],
                    <span class="hljs-title class_">Protocols</span>: [<span class="hljs-number">1</span>],
                    <span class="hljs-title class_">Sources</span>: [
                      {
                        <span class="hljs-title class_">AddressDefinition</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
                      },
                    ],
                  },
                },
              },
            ],
          },
        },
      },
      <span class="hljs-title class_">Capacity</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">RuleGroupName</span>: <span class="hljs-string">"drop-icmp"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"STATELESS"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-network-firewall/interfaces/createrulegroupcommandinput.html">CreateRuleGroupCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Policy.md">Firewall Policy</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkFirewall::RuleGroup
" style="position: relative;">gc l -t NetworkFirewall::RuleGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 3 NetworkFirewall::RuleGroup from aws                                              │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: block-domains                                                                │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RuleVariables:                                                                 │
│       IPSets:                                                                      │
│         HOME_NET:                                                                  │
│           Definition:                                                              │
│             - &quot;10.11.0.0/16&quot;                                                       │
│             - &quot;10.12.0.0/16&quot;                                                       │
│     RulesSource:                                                                   │
│       RulesSourceList:                                                             │
│         GeneratedRulesType: DENYLIST                                               │
│         TargetTypes:                                                               │
│           - &quot;HTTP_HOST&quot;                                                            │
│           - &quot;TLS_SNI&quot;                                                              │
│         Targets:                                                                   │
│           - &quot;.twitter.com&quot;                                                         │
│           - &quot;.facebook.com&quot;                                                        │
│   Capacity: 100                                                                    │
│   ConsumedCapacity: 5                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:27.432Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegrou… │
│   RuleGroupId: 9089adc6-4ac7-47cb-bd3d-4ed633d1b4c9                                │
│   RuleGroupName: block-domains                                                     │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATEFUL                                                                   │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: drop-icmp                                                                    │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RulesSource:                                                                   │
│       StatelessRulesAndCustomActions:                                              │
│         StatelessRules:                                                            │
│           - Priority: 1                                                            │
│             RuleDefinition:                                                        │
│               Actions:                                                             │
│                 - &quot;aws:drop&quot;                                                       │
│               MatchAttributes:                                                     │
│                 Destinations:                                                      │
│                   - AddressDefinition: 0.0.0.0/0                                   │
│                 Protocols:                                                         │
│                   - 1                                                              │
│                 Sources:                                                           │
│                   - AddressDefinition: 0.0.0.0/0                                   │
│   Capacity: 1                                                                      │
│   ConsumedCapacity: 1                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:27.015Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegro… │
│   RuleGroupId: 17fc6274-f2b3-40cf-963b-f9636534ee8e                                │
│   RuleGroupName: drop-icmp                                                         │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATELESS                                                                  │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: drop-ssh-between-spokes                                                      │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RuleVariables:                                                                 │
│       IPSets:                                                                      │
│         SPOKE_VPCS:                                                                │
│           Definition:                                                              │
│             - &quot;10.11.0.0/16&quot;                                                       │
│             - &quot;10.12.0.0/16&quot;                                                       │
│     RulesSource:                                                                   │
│       RulesString:       drop tcp \$SPOKE_VPCS any <> \$SPOKE_VPCS 22 (msg:&quot;Blocked… │
│                                                                                    │
│   Capacity: 100                                                                    │
│   ConsumedCapacity: 1                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:28.684Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegrou… │
│   RuleGroupId: 882cb665-5bb9-4aa7-bdc4-49c10deac13e                                │
│   RuleGroupName: drop-ssh-between-spokes                                           │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATEFUL                                                                   │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├────────────────────────────┬──────────────────────────────────────────────────────┤
│ NetworkFirewall::RuleGroup │ block-domains                                        │
│                            │ drop-icmp                                            │
│                            │ drop-ssh-between-spokes                              │
└────────────────────────────┴──────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t RuleGroup&quot; executed in 12s, 114 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 3 NetworkFirewall::RuleGroup from aws                                              │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: block-domains                                                                │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RuleVariables:                                                                 │
│       IPSets:                                                                      │
│         HOME_NET:                                                                  │
│           Definition:                                                              │
│             - "10.11.0.0/16"                                                       │
│             - "10.12.0.0/16"                                                       │
│     RulesSource:                                                                   │
│       RulesSourceList:                                                             │
│         GeneratedRulesType: DENYLIST                                               │
│         TargetTypes:                                                               │
│           - "HTTP_HOST"                                                            │
│           - "TLS_SNI"                                                              │
│         Targets:                                                                   │
│           - ".twitter.com"                                                         │
│           - ".facebook.com"                                                        │
│   Capacity: 100                                                                    │
│   ConsumedCapacity: 5                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:27.432Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegrou… │
│   RuleGroupId: 9089adc6-4ac7-47cb-bd3d-4ed633d1b4c9                                │
│   RuleGroupName: block-domains                                                     │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATEFUL                                                                   │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: drop-icmp                                                                    │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RulesSource:                                                                   │
│       StatelessRulesAndCustomActions:                                              │
│         StatelessRules:                                                            │
│           - Priority: 1                                                            │
│             RuleDefinition:                                                        │
│               Actions:                                                             │
│                 - "aws:drop"                                                       │
│               MatchAttributes:                                                     │
│                 Destinations:                                                      │
│                   - AddressDefinition: 0.0.0.0/0                                   │
│                 Protocols:                                                         │
│                   - 1                                                              │
│                 Sources:                                                           │
│                   - AddressDefinition: 0.0.0.0/0                                   │
│   Capacity: 1                                                                      │
│   ConsumedCapacity: 1                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:27.015Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegro… │
│   RuleGroupId: 17fc6274-f2b3-40cf-963b-f9636534ee8e                                │
│   RuleGroupName: drop-icmp                                                         │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATELESS                                                                  │
│                                                                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: drop-ssh-between-spokes                                                      │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   RuleGroup:                                                                       │
│     RuleVariables:                                                                 │
│       IPSets:                                                                      │
│         SPOKE_VPCS:                                                                │
│           Definition:                                                              │
│             - "10.11.0.0/16"                                                       │
│             - "10.12.0.0/16"                                                       │
│     RulesSource:                                                                   │
│       RulesString:       drop tcp \$SPOKE_VPCS any &lt;&gt; \$SPOKE_VPCS 22 (msg:"Blocked… │
│                                                                                    │
│   Capacity: 100                                                                    │
│   ConsumedCapacity: 1                                                              │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   LastModifiedTime: 2022-05-03T22:37:28.684Z                                       │
│   NumberOfAssociations: 1                                                          │
│   RuleGroupArn: arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegrou… │
│   RuleGroupId: 882cb665-5bb9-4aa7-bdc4-49c10deac13e                                │
│   RuleGroupName: drop-ssh-between-spokes                                           │
│   RuleGroupStatus: ACTIVE                                                          │
│   Tags: []                                                                         │
│   Type: STATEFUL                                                                   │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├────────────────────────────┬──────────────────────────────────────────────────────┤
│ NetworkFirewall::RuleGroup │ block-domains                                        │
│                            │ drop-icmp                                            │
│                            │ drop-ssh-between-spokes                              │
└────────────────────────────┴──────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t RuleGroup" executed in 12s, 114 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
