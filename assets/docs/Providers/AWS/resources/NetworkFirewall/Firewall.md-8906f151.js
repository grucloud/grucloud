// docs/Providers/AWS/resources/NetworkFirewall/Firewall.md
var frontmatter = {
	"id": "NetworkFirewall",
	"title": "Network Firewall"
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
var contentHtml = `<h1 id="network-firewall">Network Firewall</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#NetworkFirewalls:">Network Firewall</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Firewall&quot;,
    group: &quot;NetworkFirewall&quot;,
    properties: ({}) => ({
      DeleteProtection: false,
      FirewallName: &quot;NetworkFirewall&quot;,
      FirewallPolicyChangeProtection: false,
      SubnetChangeProtection: false,
    }),
    dependencies: () => ({
      vpc: &quot;inspection-vpc&quot;,
      subnets: [
        &quot;inspection-vpc-private-subnet-a&quot;,
        &quot;inspection-vpc-private-subnet-b&quot;,
        &quot;inspection-vpc-private-subnet-c&quot;,
      ],
      firewallPolicy: &quot;firewall-policy&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Firewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DeleteProtection</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">FirewallName</span>: <span class="hljs-string">"NetworkFirewall"</span>,
      <span class="hljs-title class_">FirewallPolicyChangeProtection</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">SubnetChangeProtection</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"inspection-vpc"</span>,
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"inspection-vpc-private-subnet-a"</span>,
        <span class="hljs-string">"inspection-vpc-private-subnet-b"</span>,
        <span class="hljs-string">"inspection-vpc-private-subnet-c"</span>,
      ],
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"firewall-policy"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-network-firewall/interfaces/createfirewallcommandinput.html">CreateFirewallCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../EC2/Vpc.md">Vpc</a></li>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="./Policy.md">Firewall Policy</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./LoggingConfiguration.md">Logging Configuration</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Firewall
" style="position: relative;">gc l -t Firewall
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::Firewall from aws                                               │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: NetworkFirewall                                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   DeleteProtection: false                                                          │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   FirewallArn: arn:aws:network-firewall:us-east-1:840541460064:firewall/NetworkFi… │
│   FirewallId: 6587ce6b-02f2-4416-8d44-cdfb5e165e9e                                 │
│   FirewallName: NetworkFirewall                                                    │
│   FirewallPolicyArn: arn:aws:network-firewall:us-east-1:840541460064:firewall-pol… │
│   FirewallPolicyChangeProtection: false                                            │
│   SubnetChangeProtection: false                                                    │
│   SubnetMappings:                                                                  │
│     - SubnetId: subnet-0339dd3e4787f3a36                                           │
│     - SubnetId: subnet-065b1de258bfae082                                           │
│     - SubnetId: subnet-0f5e07842fa201ddb                                           │
│   Tags: []                                                                         │
│   VpcId: vpc-021c0573712bc7d11                                                     │
│   FirewallStatus:                                                                  │
│     ConfigurationSyncStateSummary: IN_SYNC                                         │
│     Status: READY                                                                  │
│     SyncStates:                                                                    │
│       us-east-1a:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-04b4027d3d0ecb51d                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-0339dd3e4787f3a36                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│       us-east-1b:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-03974c3f6d7f02033                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-065b1de258bfae082                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│       us-east-1c:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-0fb257c522a1f8554                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-0f5e07842fa201ddb                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│   UpdateToken: eb295f8f-b321-4794-a36e-944bb9e2ab10                                │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├───────────────────────────┬───────────────────────────────────────────────────────┤
│ NetworkFirewall::Firewall │ NetworkFirewall                                       │
└───────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Firewall&quot; executed in 8s, 194 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::Firewall from aws                                               │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: NetworkFirewall                                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   DeleteProtection: false                                                          │
│   EncryptionConfiguration:                                                         │
│     KeyId: AWS_OWNED_KMS_KEY                                                       │
│     Type: AWS_OWNED_KMS_KEY                                                        │
│   FirewallArn: arn:aws:network-firewall:us-east-1:840541460064:firewall/NetworkFi… │
│   FirewallId: 6587ce6b-02f2-4416-8d44-cdfb5e165e9e                                 │
│   FirewallName: NetworkFirewall                                                    │
│   FirewallPolicyArn: arn:aws:network-firewall:us-east-1:840541460064:firewall-pol… │
│   FirewallPolicyChangeProtection: false                                            │
│   SubnetChangeProtection: false                                                    │
│   SubnetMappings:                                                                  │
│     - SubnetId: subnet-0339dd3e4787f3a36                                           │
│     - SubnetId: subnet-065b1de258bfae082                                           │
│     - SubnetId: subnet-0f5e07842fa201ddb                                           │
│   Tags: []                                                                         │
│   VpcId: vpc-021c0573712bc7d11                                                     │
│   FirewallStatus:                                                                  │
│     ConfigurationSyncStateSummary: IN_SYNC                                         │
│     Status: READY                                                                  │
│     SyncStates:                                                                    │
│       us-east-1a:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-04b4027d3d0ecb51d                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-0339dd3e4787f3a36                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│       us-east-1b:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-03974c3f6d7f02033                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-065b1de258bfae082                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│       us-east-1c:                                                                  │
│         Attachment:                                                                │
│           EndpointId: vpce-0fb257c522a1f8554                                       │
│           Status: READY                                                            │
│           SubnetId: subnet-0f5e07842fa201ddb                                       │
│         Config:                                                                    │
│           arn:aws:network-firewall:us-east-1:840541460064:firewall-policy/firewal… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: e29b2c57-c7a2-4856-81fc-23d0d2f89ec7                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/bloc… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 9361a827-c2a9-47a9-9b60-c1a56a9cc94a                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateful-rulegroup/drop… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: f26cf1c0-f00b-44e0-9bb9-7643d702361f                      │
│           arn:aws:network-firewall:us-east-1:840541460064:stateless-rulegroup/dro… │
│             SyncStatus: IN_SYNC                                                    │
│             UpdateToken: 498c287a-8d54-497d-ab88-f04477acc5f5                      │
│   UpdateToken: eb295f8f-b321-4794-a36e-944bb9e2ab10                                │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├───────────────────────────┬───────────────────────────────────────────────────────┤
│ NetworkFirewall::Firewall │ NetworkFirewall                                       │
└───────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Firewall" executed in 8s, 194 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
