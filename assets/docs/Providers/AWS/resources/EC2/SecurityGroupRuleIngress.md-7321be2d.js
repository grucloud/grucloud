// docs/Providers/AWS/resources/EC2/SecurityGroupRuleIngress.md
var frontmatter = { "title": "SecurityGroupRuleIngress" };
var toc = { "children": [{
	"value": "Ingress rule for SSH",
	"id": "ingress-rule-for-ssh",
	"level": 2,
	"children": [{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	}, {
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
var contentHtml = `<h1 id="security-group-rule-ingress">SecurityGroupRuleIngress</h1>
<p>Manages a security group ingress rule.</p>
<h1 id="example">Example</h1>
<h2 id="ingress-rule-for-ssh">Ingress rule for SSH</h2>
<p>The following example creates a security rule to allow ingress SSH traffic.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SecurityGroupRuleIngress&quot;,
    group: &quot;EC2&quot;,
    name: &quot;EcsSecurityGroup-rule-ingress-tcp-80-v4&quot;,
    properties: ({}) => ({
      IpProtocol: &quot;tcp&quot;,
      FromPort: 80,
      ToPort: 80,
      IpRanges: [
        {
          CidrIp: &quot;0.0.0.0/0&quot;,
        },
      ],
    }),
    dependencies: () => ({
      securityGroup: &quot;sg::Vpc::EcsSecurityGroup&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SecurityGroupRuleIngress"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"EcsSecurityGroup-rule-ingress-tcp-80-v4"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">IpProtocol</span>: <span class="hljs-string">"tcp"</span>,
      <span class="hljs-title class_">FromPort</span>: <span class="hljs-number">80</span>,
      <span class="hljs-title class_">ToPort</span>: <span class="hljs-number">80</span>,
      <span class="hljs-title class_">IpRanges</span>: [
        {
          <span class="hljs-title class_">CidrIp</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">securityGroup</span>: <span class="hljs-string">"sg::Vpc::EcsSecurityGroup"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">ec2 in vpc</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./SecurityGroup.md">EC2 SecurityGroup</a></li>
<li><a href="./ManagedPrefixList.md">EC2 ManagedPrefixList</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the ingress rules with the filter <code>EC2::SecurityGroupRuleIngress</code></p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::SecurityGroupRuleIngress
" style="position: relative;">gc l -t EC2::SecurityGroupRuleIngress
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::SecurityGroupRuleIngress from aws                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default-rule-ingress-all                                       │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   GroupName: default                                                                     │
│   IpProtocol: -1                                                                         │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0807ac732d3e193d3                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ-rule-ingress-tcp-80     │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0d33d0925a8df9124                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-ingress-tcp-80       │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│       Description: Allow from anyone on port 80                                          │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├───────────────────────────────┬─────────────────────────────────────────────────────────┤
│ EC2::SecurityGroupRuleIngress │ sg::vpclink-ex-vpc::default-rule-ingress-all            │
│                               │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML… │
│                               │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNT… │
└───────────────────────────────┴─────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::SecurityGroupRuleIngress&quot; executed in 4s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::SecurityGroupRuleIngress from aws                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default-rule-ingress-all                                       │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   GroupName: default                                                                     │
│   IpProtocol: -1                                                                         │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0807ac732d3e193d3                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ-rule-ingress-tcp-80     │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs:                                                                      │
│     -                                                                                    │
│       GroupId: sg-0d33d0925a8df9124                                                      │
│       UserId: 840541460064                                                               │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4-rule-ingress-tcp-80       │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   FromPort: 80                                                                           │
│   IpProtocol: tcp                                                                        │
│   IpRanges:                                                                              │
│     - CidrIp: 0.0.0.0/0                                                                  │
│       Description: Allow from anyone on port 80                                          │
│   ToPort: 80                                                                             │
│   UserIdGroupPairs: []                                                                   │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├───────────────────────────────┬─────────────────────────────────────────────────────────┤
│ EC2::SecurityGroupRuleIngress │ sg::vpclink-ex-vpc::default-rule-ingress-all            │
│                               │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML… │
│                               │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNT… │
└───────────────────────────────┴─────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t EC2::SecurityGroupRuleIngress" executed in 4s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
