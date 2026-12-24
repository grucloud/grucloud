// docs/Providers/AWS/resources/EC2/SecurityGroup.md
var frontmatter = {
	"id": "SecurityGroup",
	"title": "Security Group"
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
var contentHtml = `<h1 id="security-group">Security Group</h1>
<p>Create a security group, used to restrict network access to the EC2 instances.</p>
<p>Add new ingress and egress rules with <a href="./SecurityGroupRuleIngress">SecurityGroupRuleIngress</a> and <a href="./SecurityGroupRuleEgress">SecurityGroupRuleEgress</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SecurityGroup&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      GroupName: &quot;EcsSecurityGroup&quot;
      Description: &quot;Managed By GruCloud&quot;,
    }),
    dependencies: () => ({
      vpc: &quot;Vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SecurityGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">GroupName</span>: <span class="hljs-string">"EcsSecurityGroup"</span>
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Managed By GruCloud"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"Vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">ec2-vpc</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/authorizesecuritygroupingresscommandinput.html">AuthorizeSecurityGroupIngressCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="../EC2/ClientVpnEndpoint.md">EC2 Client Vpn Endpoint</a></li>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="./SecurityGroupRuleIngress.md">EC2 SecurityGroup Rule Ingress</a></li>
<li><a href="./SecurityGroupRuleEgress.md">EC2 SecurityGroup Rule Egress</a></li>
<li><a href="../ECS/Service.md">ECS Service</a></li>
<li><a href="../ElastiCache/Cluster.md">ElastiCache Cluster</a></li>
<li><a href="../EMRServerless/Application.md">EMRServerless Application</a></li>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
<li><a href="../MSK/ClusterV2.md">MSK Cluster V2</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::SecurityGroup
" style="position: relative;">gc l -t EC2::SecurityGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::SecurityGroup from aws                                                            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpc-default::default                                                           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: default VPC security group                                                │
│   GroupName: default                                                                     │
│   IpPermissions: []                                                                      │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-4e82a670                                                                   │
│   IpPermissionsEgress: []                                                                │
│   Tags:                                                                                  │
│     - Key: sg-rule-egress-test::namespace                                                │
│       Value:                                                                             │
│     - Key: sg-rule-ingress-test::namespace                                               │
│       Value:                                                                             │
│   VpcId: vpc-faff3987                                                                    │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default                                                        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: default VPC security group                                                │
│   GroupName: default                                                                     │
│   IpPermissions:                                                                         │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0807ac732d3e193d3                                                  │
│           UserId: 840541460064                                                           │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   IpPermissionsEgress:                                                                   │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                         │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: ECS Security Group                                                        │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   IpPermissions:                                                                         │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0d33d0925a8df9124                                                  │
│           UserId: 840541460064                                                           │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   IpPermissionsEgress:                                                                   │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: apigw-vpclink-pvt-alb                                                       │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                  │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4                           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: LoadBalancer Security Group                                               │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   IpPermissions:                                                                         │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│           Description: Allow from anyone on port 80                                      │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs: []                                                               │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   IpPermissionsEgress:                                                                   │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0ed32b4daab4b0d89                                                  │
│           UserId: 840541460064                                                           │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: apigw-vpclink-pvt-alb                                                       │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4                    │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::SecurityGroup │ sg::vpc-default::default                                           │
│                    │ sg::vpclink-ex-vpc::default                                        │
│                    │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ         │
│                    │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4           │
└────────────────────┴────────────────────────────────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::SecurityGroup&quot; executed in 5s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::SecurityGroup from aws                                                            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpc-default::default                                                           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: default VPC security group                                                │
│   GroupName: default                                                                     │
│   IpPermissions: []                                                                      │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-4e82a670                                                                   │
│   IpPermissionsEgress: []                                                                │
│   Tags:                                                                                  │
│     - Key: sg-rule-egress-test::namespace                                                │
│       Value:                                                                             │
│     - Key: sg-rule-ingress-test::namespace                                               │
│       Value:                                                                             │
│   VpcId: vpc-faff3987                                                                    │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::default                                                        │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: default VPC security group                                                │
│   GroupName: default                                                                     │
│   IpPermissions:                                                                         │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0807ac732d3e193d3                                                  │
│           UserId: 840541460064                                                           │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0807ac732d3e193d3                                                          │
│   IpPermissionsEgress:                                                                   │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                         │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: ECS Security Group                                                        │
│   GroupName: sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                                      │
│   IpPermissions:                                                                         │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0d33d0925a8df9124                                                  │
│           UserId: 840541460064                                                           │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0ed32b4daab4b0d89                                                          │
│   IpPermissionsEgress:                                                                   │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: apigw-vpclink-pvt-alb                                                       │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ                  │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4                           │
│ managedByUs: NO                                                                          │
│ live:                                                                                    │
│   Description: LoadBalancer Security Group                                               │
│   GroupName: sam-app-LoadBalancerSG-10GJVKU6RNTZ4                                        │
│   IpPermissions:                                                                         │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│           Description: Allow from anyone on port 80                                      │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs: []                                                               │
│   OwnerId: 840541460064                                                                  │
│   GroupId: sg-0d33d0925a8df9124                                                          │
│   IpPermissionsEgress:                                                                   │
│     - FromPort: 80                                                                       │
│       IpProtocol: tcp                                                                    │
│       IpRanges: []                                                                       │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       ToPort: 80                                                                         │
│       UserIdGroupPairs:                                                                  │
│         -                                                                                │
│           GroupId: sg-0ed32b4daab4b0d89                                                  │
│           UserId: 840541460064                                                           │
│     -                                                                                    │
│       IpProtocol: -1                                                                     │
│       IpRanges:                                                                          │
│         - CidrIp: 0.0.0.0/0                                                              │
│       Ipv6Ranges: []                                                                     │
│       PrefixListIds: []                                                                  │
│       UserIdGroupPairs: []                                                               │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: apigw-vpclink-pvt-alb                                                       │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4                    │
│   VpcId: vpc-0014a19e63f41cf99                                                           │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::SecurityGroup │ sg::vpc-default::default                                           │
│                    │ sg::vpclink-ex-vpc::default                                        │
│                    │ sg::vpclink-ex-vpc::sam-app-ECSSecurityGroup-1FYEJS4ML4TYJ         │
│                    │ sg::vpclink-ex-vpc::sam-app-LoadBalancerSG-10GJVKU6RNTZ4           │
└────────────────────┴────────────────────────────────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command "gc l -t EC2::SecurityGroup" executed in 5s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
