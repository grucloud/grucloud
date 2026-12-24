// docs/Providers/AWS/resources/ElasticLoadBalancingV2/TargetGroup.md
var frontmatter = {
	"id": "TargetGroup",
	"title": "Target Group"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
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
		"value": "Source Code",
		"id": "source-code",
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
var contentHtml = `<h1 id="target-group">Target Group</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ec2/v2/home?#TargetGroups:">ELB Target Group</a>.</p>
<p>A target group can be attached directly to an AutoScaling Group or an AutoScaling Group created by an EKS Node Group.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TargetGroup&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Name: &quot;target-group-rest&quot;,
      Protocol: &quot;HTTP&quot;,
      Port: 30020,
      HealthCheckProtocol: &quot;HTTP&quot;,
      HealthCheckPort: &quot;traffic-port&quot;,
      HealthCheckEnabled: true,
      HealthCheckIntervalSeconds: 30,
      HealthCheckTimeoutSeconds: 5,
      HealthyThresholdCount: 5,
      HealthCheckPath: &quot;/api/v1/version&quot;,
      Matcher: {
        HttpCode: &quot;200&quot;,
      },
      TargetType: &quot;instance&quot;,
      ProtocolVersion: &quot;HTTP1&quot;,
    }),
    dependencies: () => ({
      vpc: &quot;VPC&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TargetGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"target-group-rest"</span>,
      <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"HTTP"</span>,
      <span class="hljs-title class_">Port</span>: <span class="hljs-number">30020</span>,
      <span class="hljs-title class_">HealthCheckProtocol</span>: <span class="hljs-string">"HTTP"</span>,
      <span class="hljs-title class_">HealthCheckPort</span>: <span class="hljs-string">"traffic-port"</span>,
      <span class="hljs-title class_">HealthCheckEnabled</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">HealthCheckIntervalSeconds</span>: <span class="hljs-number">30</span>,
      <span class="hljs-title class_">HealthCheckTimeoutSeconds</span>: <span class="hljs-number">5</span>,
      <span class="hljs-title class_">HealthyThresholdCount</span>: <span class="hljs-number">5</span>,
      <span class="hljs-title class_">HealthCheckPath</span>: <span class="hljs-string">"/api/v1/version"</span>,
      <span class="hljs-title class_">Matcher</span>: {
        <span class="hljs-title class_">HttpCode</span>: <span class="hljs-string">"200"</span>,
      },
      <span class="hljs-title class_">TargetType</span>: <span class="hljs-string">"instance"</span>,
      <span class="hljs-title class_">ProtocolVersion</span>: <span class="hljs-string">"HTTP1"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"VPC"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<p>The list of properties are the parameter of <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elastic-load-balancing-v2/interfaces/createtargetgroupcommandinput.html">CreateTargetGroupCommandInput</a></p>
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
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Vpc.md">VPC</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Listener.md">Listener</a></li>
<li><a href="../AutoScaling/AutoScalingAttachment.md">AutoScalingGroup AutoScalingAttachment</a></li>
<li><a href="../CodeDeploy/DeploymentGroup.md">CodeDeploy DeploymentGroup</a></li>
<li><a href="../ECS/Service.md">ECS Service</a></li>
<li><a href="../ECS/TaskSet.md">ECS TaskSet</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t TargetGroup
" style="position: relative;">gc l -t TargetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 ElasticLoadBalancingV2::TargetGroup from aws                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: target-group-rest                                                     │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:targ… │
│   TargetGroupName: target-group-rest                                        │
│   Protocol: HTTP                                                            │
│   Port: 30020                                                               │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   HealthCheckProtocol: HTTP                                                 │
│   HealthCheckPort: traffic-port                                             │
│   HealthCheckEnabled: true                                                  │
│   HealthCheckIntervalSeconds: 30                                            │
│   HealthCheckTimeoutSeconds: 5                                              │
│   HealthyThresholdCount: 5                                                  │
│   UnhealthyThresholdCount: 2                                                │
│   HealthCheckPath: /                                                        │
│   Matcher:                                                                  │
│     HttpCode: 200                                                           │
│   LoadBalancerArns:                                                         │
│     - &quot;arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbalancer/ap… │
│   TargetType: instance                                                      │
│   ProtocolVersion: HTTP1                                                    │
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
│       Value: target-group-rest                                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: target-group-web                                                      │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:targ… │
│   TargetGroupName: target-group-web                                         │
│   Protocol: HTTP                                                            │
│   Port: 30010                                                               │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   HealthCheckProtocol: HTTP                                                 │
│   HealthCheckPort: traffic-port                                             │
│   HealthCheckEnabled: true                                                  │
│   HealthCheckIntervalSeconds: 30                                            │
│   HealthCheckTimeoutSeconds: 5                                              │
│   HealthyThresholdCount: 5                                                  │
│   UnhealthyThresholdCount: 2                                                │
│   HealthCheckPath: /                                                        │
│   Matcher:                                                                  │
│     HttpCode: 200                                                           │
│   LoadBalancerArns:                                                         │
│     - &quot;arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbalancer/ap… │
│   TargetType: instance                                                      │
│   ProtocolVersion: HTTP1                                                    │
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
│       Value: target-group-web                                               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────┬───────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::TargetGroup │ target-group-rest                                     │
│                    │ target-group-web                                      │
└────────────────────┴───────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t TargetGroup&quot; executed in 4s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 ElasticLoadBalancingV2::TargetGroup from aws                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: target-group-rest                                                     │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:targ… │
│   TargetGroupName: target-group-rest                                        │
│   Protocol: HTTP                                                            │
│   Port: 30020                                                               │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   HealthCheckProtocol: HTTP                                                 │
│   HealthCheckPort: traffic-port                                             │
│   HealthCheckEnabled: true                                                  │
│   HealthCheckIntervalSeconds: 30                                            │
│   HealthCheckTimeoutSeconds: 5                                              │
│   HealthyThresholdCount: 5                                                  │
│   UnhealthyThresholdCount: 2                                                │
│   HealthCheckPath: /                                                        │
│   Matcher:                                                                  │
│     HttpCode: 200                                                           │
│   LoadBalancerArns:                                                         │
│     - "arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbalancer/ap… │
│   TargetType: instance                                                      │
│   ProtocolVersion: HTTP1                                                    │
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
│       Value: target-group-rest                                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: target-group-web                                                      │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:targ… │
│   TargetGroupName: target-group-web                                         │
│   Protocol: HTTP                                                            │
│   Port: 30010                                                               │
│   VpcId: vpc-055bc1b8bdcbd18ac                                              │
│   HealthCheckProtocol: HTTP                                                 │
│   HealthCheckPort: traffic-port                                             │
│   HealthCheckEnabled: true                                                  │
│   HealthCheckIntervalSeconds: 30                                            │
│   HealthCheckTimeoutSeconds: 5                                              │
│   HealthyThresholdCount: 5                                                  │
│   UnhealthyThresholdCount: 2                                                │
│   HealthCheckPath: /                                                        │
│   Matcher:                                                                  │
│     HttpCode: 200                                                           │
│   LoadBalancerArns:                                                         │
│     - "arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbalancer/ap… │
│   TargetType: instance                                                      │
│   ProtocolVersion: HTTP1                                                    │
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
│       Value: target-group-web                                               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────┬───────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::TargetGroup │ target-group-rest                                     │
│                    │ target-group-web                                      │
└────────────────────┴───────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t TargetGroup" executed in 4s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
