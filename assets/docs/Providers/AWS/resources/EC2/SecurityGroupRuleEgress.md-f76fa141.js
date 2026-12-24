// docs/Providers/AWS/resources/EC2/SecurityGroupRuleEgress.md
var frontmatter = { "title": "SecurityGroupRuleEgress" };
var toc = { "children": [{
	"value": "Ingress rule for SSH",
	"id": "ingress-rule-for-ssh",
	"level": 2,
	"children": [{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	}]
}, {
	"value": "Listing",
	"id": "listing",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="security-group-rule-egress">SecurityGroupRuleEgress</h1>
<p>Manages a security group egress rule.</p>
<h1 id="example">Example</h1>
<h2 id="ingress-rule-for-ssh">Ingress rule for SSH</h2>
<p>The following example creates a security rule to allow egress traffic.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SecurityGroupRuleEgress&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      IpProtocol: &quot;tcp&quot;,
      FromPort: 1024,
      ToPort: 65535,
      IpRanges: [
        {
          CidrIp: &quot;0.0.0.0/0&quot;,
        },
      ],
      Ipv6Ranges: [
        {
          CidrIpv6: &quot;::/0&quot;,
        },
      ],
    }),
    dependencies: () => ({
      securityGroup: &quot;sg::Vpc::security-group-cluster-test&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SecurityGroupRuleEgress"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">IpProtocol</span>: <span class="hljs-string">"tcp"</span>,
      <span class="hljs-title class_">FromPort</span>: <span class="hljs-number">1024</span>,
      <span class="hljs-title class_">ToPort</span>: <span class="hljs-number">65535</span>,
      <span class="hljs-title class_">IpRanges</span>: [
        {
          <span class="hljs-title class_">CidrIp</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
        },
      ],
      <span class="hljs-title class_">Ipv6Ranges</span>: [
        {
          <span class="hljs-title class_">CidrIpv6</span>: <span class="hljs-string">"::/0"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">securityGroup</span>: <span class="hljs-string">"sg::Vpc::security-group-cluster-test"</span>,
    }),
  },
];
</code></pre>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./SecurityGroup.md">EC2 SecurityGroup</a></li>
<li><a href="./ManagedPrefixList.md">EC2 ManagedPrefixList</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the ingress rules with the filter <code>SecurityGroupRuleEgress</code></p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::SecurityGroupRuleEgress
" style="position: relative;">gc l -t EC2::SecurityGroupRuleEgress
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::SecurityGroupRuleEgress from aws                                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default-rule-egress-all                                        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   GroupName: default                                                                     │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ-rule-egress-all         │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-egress-all           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-egress-tcp-80        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0ed32b4daab4b0d89                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────┬──────────────────────────────────────────────────────────┤
│ EC2::SecurityGroupRuleEgress │ sg::vpclink-ex-vpc::default-rule-egress-all              │
│                              │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4… │
│                              │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ… │
│                              │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ… │
└──────────────────────────────┴──────────────────────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::SecurityGroupRuleEgress&quot; executed in 4s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::SecurityGroupRuleEgress from aws                                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default-rule-egress-all                                        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   GroupName: default                                                                     │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ-rule-egress-all         │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-egress-all           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   IpProtocol: -1                                                                         │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-egress-tcp-80        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0ed32b4daab4b0d89                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────┬──────────────────────────────────────────────────────────┤
│ EC2::SecurityGroupRuleEgress │ sg::vpclink-ex-vpc::default-rule-egress-all              │
│                              │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4… │
│                              │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ… │
│                              │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ… │
└──────────────────────────────┴──────────────────────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command "gc l -t EC2::SecurityGroupRuleEgress" executed in 4s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
