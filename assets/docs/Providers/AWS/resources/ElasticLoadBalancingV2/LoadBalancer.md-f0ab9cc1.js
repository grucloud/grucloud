// docs/Providers/AWS/resources/ElasticLoadBalancingV2/LoadBalancer.md
var frontmatter = {
	"id": "LoadBalancer",
	"title": "Load Balancer"
};
var toc = { "children": [
	{
		"value": "Example:",
		"id": "example",
		"level": 2,
		"children": [{
			"value": "Load Balancer in a VPC",
			"id": "load-balancer-in-a-vpc",
			"level": 3,
			"children": []
		}, {
			"value": "Reference an existing Load Balancer",
			"id": "reference-an-existing-load-balancer",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Source Code",
		"id": "source-code",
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
var contentHtml = `<h1 id="load-balancer">Load Balancer</h1>
<p>Manage an <a href="https://console.aws.amazon.com/ec2/v2/home?#LoadBalancers:">AWS Load Balancer</a>.</p>
<h2 id="example">Example:</h2>
<h3 id="load-balancer-in-a-vpc">Load Balancer in a VPC</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LoadBalancer&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Name: &quot;load-balancer&quot;,
      Scheme: &quot;internet-facing&quot;,
      Type: &quot;application&quot;,
      IpAddressType: &quot;ipv4&quot;,
    }),
    dependencies: () => ({
      subnets: [&quot;SubnetPublicUSEAST1D&quot;, &quot;SubnetPublicUSEAST1F&quot;],
      securityGroups: [&quot;load-balancer&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LoadBalancer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"load-balancer"</span>,
      <span class="hljs-title class_">Scheme</span>: <span class="hljs-string">"internet-facing"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"application"</span>,
      <span class="hljs-title class_">IpAddressType</span>: <span class="hljs-string">"ipv4"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"SubnetPublicUSEAST1D"</span>, <span class="hljs-string">"SubnetPublicUSEAST1F"</span>],
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"load-balancer"</span>],
    }),
  },
];
</code></pre>
<h3 id="reference-an-existing-load-balancer">Reference an existing Load Balancer</h3>
<p>When using the <em>AWS Load Balancer Controller</em> to create the load balancer &amp; associated resources, there is the need to get a reference to this load balancer.</p>
<pre><code class="language-js hljs" data-code="const clusterName = &quot;cluster&quot;;

exports.createResources = () => [
  {
    type: &quot;LoadBalancer&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    name: &quot;load-balancer&quot;,
    readOnly: true,
    filterLives: ({ resources }) =>
      pipe([
        () => resources,
        find(
          pipe([
            get(&quot;live.Tags&quot;),
            find(
              and([
                eq(get(&quot;Key&quot;), &quot;elbv2.k8s.aws/cluster&quot;),
                eq(get(&quot;Value&quot;), clusterName),
              ])
            ),
          ])
        ),
      ])(),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> clusterName = <span class="hljs-string">"cluster"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LoadBalancer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"load-balancer"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">filterLives</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span>
      <span class="hljs-title function_">pipe</span>([
        <span class="hljs-function">() =&gt;</span> resources,
        <span class="hljs-title function_">find</span>(
          <span class="hljs-title function_">pipe</span>([
            <span class="hljs-title function_">get</span>(<span class="hljs-string">"live.Tags"</span>),
            <span class="hljs-title function_">find</span>(
              <span class="hljs-title function_">and</span>([
                <span class="hljs-title function_">eq</span>(<span class="hljs-title function_">get</span>(<span class="hljs-string">"Key"</span>), <span class="hljs-string">"elbv2.k8s.aws/cluster"</span>),
                <span class="hljs-title function_">eq</span>(<span class="hljs-title function_">get</span>(<span class="hljs-string">"Value"</span>), clusterName),
              ])
            ),
          ])
        ),
      ])(),
  },
];
</code></pre>
<h2 id="source-code">Source Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ElasticLoadBalancingV2/load-balancer">Load Balancer simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CodeDeploy/codedeploy-ecs">code deploy ecs</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EKS/eks-load-balancer">EKS with load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/routing-failover-policy">Route53 failover policy</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">serverless-patterns apigw-fargate-cdk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">serverless-patterns apigw-vpclink-pvt-alb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">serverless-patterns fargate-aurora-serverless-cdk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge">serverless-patterns fargate-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-loadbalancer">wafv2-loadbalancer</a></li>
</ul>
<h2 id="properties">Properties</h2>
<p>The list of properties are defined in <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elastic-load-balancing-v2/interfaces/createloadbalancercommandinput.html">CreateLoadBalancerCommandInput</a></p>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">SecurityGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../GlobalAccelerator/EndpointGroup.md">GlobalAccelerator Endpoint Group</a></li>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t LoadBalancer
" style="position: relative;">gc l -t LoadBalancer
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 ElasticLoadBalancingV2::LoadBalancer from aws                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: load-balancer                                                         │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:123456789123:loa… │
│   DNSName: load-balancer-742239368.us-east-1.elb.amazonaws.com              │
│   CanonicalHostedZoneId: Z35SXDOTRQ7X7K                                     │
│   CreatedTime: 2021-10-29T17:13:03.430Z                                     │
│   LoadBalancerName: load-balancer                                           │
│   Scheme: internet-facing                                                   │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   State:                                                                    │
│     Code: active                                                            │
│   Type: application                                                         │
│   AvailabilityZones:                                                        │
│     - ZoneName: us-east-1a                                                  │
│       SubnetId: subnet-05ee2729854925587                                    │
│       LoadBalancerAddresses: []                                             │
│     - ZoneName: us-east-1b                                                  │
│       SubnetId: subnet-0ec0f9a0cec61d35b                                    │
│       LoadBalancerAddresses: []                                             │
│   SecurityGroups:                                                           │
│     - &quot;sg-0111f30f176535b9d&quot;                                                │
│   IpAddressType: ipv4                                                       │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: load-balancer                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────────┬──────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::LoadBalancer │ load-balancer                                        │
└─────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t LoadBalancer&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 ElasticLoadBalancingV2::LoadBalancer from aws                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: load-balancer                                                         │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:123456789123:loa… │
│   DNSName: load-balancer-742239368.us-east-1.elb.amazonaws.com              │
│   CanonicalHostedZoneId: Z35SXDOTRQ7X7K                                     │
│   CreatedTime: 2021-10-29T17:13:03.430Z                                     │
│   LoadBalancerName: load-balancer                                           │
│   Scheme: internet-facing                                                   │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   State:                                                                    │
│     Code: active                                                            │
│   Type: application                                                         │
│   AvailabilityZones:                                                        │
│     - ZoneName: us-east-1a                                                  │
│       SubnetId: subnet-05ee2729854925587                                    │
│       LoadBalancerAddresses: []                                             │
│     - ZoneName: us-east-1b                                                  │
│       SubnetId: subnet-0ec0f9a0cec61d35b                                    │
│       LoadBalancerAddresses: []                                             │
│   SecurityGroups:                                                           │
│     - "sg-0111f30f176535b9d"                                                │
│   IpAddressType: ipv4                                                       │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: load-balancer                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────────┬──────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::LoadBalancer │ load-balancer                                        │
└─────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t LoadBalancer" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
