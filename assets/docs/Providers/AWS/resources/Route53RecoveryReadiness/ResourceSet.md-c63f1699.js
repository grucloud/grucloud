// docs/Providers/AWS/resources/Route53RecoveryReadiness/ResourceSet.md
var frontmatter = {
	"id": "ResourceSet",
	"title": "Resource Set"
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
var contentHtml = `<h1 id="resource-set">Resource Set</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/readiness/resource-sets">Route53 Recovery Readiness Resource Set</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ResourceSet&quot;,
    group: &quot;Route53RecoveryReadiness&quot;,
    properties: ({ getId }) => ({
      ResourceSetName: &quot;dynamodb&quot;,
      ResourceSetType: &quot;AWS::DynamoDB::Table&quot;,
      Resources: [
        {
          ReadinessScopes: [
            \`\${getId({
              type: &quot;Cell&quot;,
              group: &quot;Route53RecoveryReadiness&quot;,
              name: &quot;my-recoverygroup-cell1&quot;,
            })}\`,
          ],
          ResourceArn: \`\${getId({
            type: &quot;Table&quot;,
            group: &quot;DynamoDB&quot;,
            name: &quot;my-table&quot;,
          })}\`,
        },
      ],
    }),
    dependencies: ({}) => ({
      cells: [&quot;my-recoverygroup-cell1&quot;],
      dynamoDBTable: &quot;my-table&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourceSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryReadiness"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">ResourceSetName</span>: <span class="hljs-string">"dynamodb"</span>,
      <span class="hljs-title class_">ResourceSetType</span>: <span class="hljs-string">"AWS::DynamoDB::Table"</span>,
      <span class="hljs-title class_">Resources</span>: [
        {
          <span class="hljs-title class_">ReadinessScopes</span>: [
            <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"Cell"</span>,
              group: <span class="hljs-string">"Route53RecoveryReadiness"</span>,
              name: <span class="hljs-string">"my-recoverygroup-cell1"</span>,
            })}</span>\`</span>,
          ],
          <span class="hljs-title class_">ResourceArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Table"</span>,
            group: <span class="hljs-string">"DynamoDB"</span>,
            name: <span class="hljs-string">"my-table"</span>,
          })}</span>\`</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">cells</span>: [<span class="hljs-string">"my-recoverygroup-cell1"</span>],
      <span class="hljs-attr">dynamoDBTable</span>: <span class="hljs-string">"my-table"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53RecoveryReadiness/route53-recovery-readiness">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-readiness/interfaces/createresourcesetcommandinput.html">CreateResourceSetCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../APIGateway/Stage.md">APIGateway Stage</a></li>
<li><a href="../ApiGatewayV2/Stage.md">ApiGatewayV2 Stage</a></li>
<li><a href="../AutoScaling/AutoScalingGroup.md">AutoScalingGroup</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch MetricAlarm</a></li>
<li><a href="../DynamoDB/Table.md">DynamoDB Table</a></li>
<li><a href="../EC2/CustomerGateway.md">EC2 CustomerGateway</a></li>
<li><a href="../EC2/Volume.md">EC2 Volume</a></li>
<li><a href="../EC2/Vpc.md">EC2 Vpc</a></li>
<li><a href="../EC2/VpnConnection.md">EC2 VpnConnection</a></li>
<li><a href="../EC2/VpnGateway.md">EC2 VpnGateway</a></li>
<li><a href="../ElasticLoadBalancingV2/LoadBalancer.md">ElasticLoadBalancingV2 LoadBalancer</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../RDS/DBCluster.md">RDS DBCluster</a></li>
<li><a href="../Route53/HealthCheck.md">Route53 HealthCheck</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
<li><a href="../SNS/Subscription.md">SNS Subscription</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ReadinessCheck.md">ReadinessCheck</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryReadiness::ResourceSet</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryReadiness::ResourceSet
" style="position: relative;">gc list -t Route53RecoveryReadiness::ResourceSet
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::ResourceSet from aws                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb                                                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ResourceSetArn: arn:aws:route53-recovery-readiness::840541460064:resource-se… │
│   ResourceSetName: dynamodb                                                     │
│   ResourceSetType: AWS::DynamoDB::Table                                         │
│   Resources:                                                                    │
│     -                                                                           │
│       ReadinessScopes:                                                          │
│         - &quot;arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygr… │
│       ResourceArn: arn:aws:dynamodb:us-east-1:840541460064:table/my-table       │
│   Tags:                                                                         │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├───────────────────────────────────────┬────────────────────────────────────────┤
│ Route53RecoveryReadiness::ResourceSet │ dynamodb                               │
└───────────────────────────────────────┴────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryReadiness::ResourceSet&quot; executed in 5s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::ResourceSet from aws                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb                                                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ResourceSetArn: arn:aws:route53-recovery-readiness::840541460064:resource-se… │
│   ResourceSetName: dynamodb                                                     │
│   ResourceSetType: AWS::DynamoDB::Table                                         │
│   Resources:                                                                    │
│     -                                                                           │
│       ReadinessScopes:                                                          │
│         - "arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygr… │
│       ResourceArn: arn:aws:dynamodb:us-east-1:840541460064:table/my-table       │
│   Tags:                                                                         │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├───────────────────────────────────────┬────────────────────────────────────────┤
│ Route53RecoveryReadiness::ResourceSet │ dynamodb                               │
└───────────────────────────────────────┴────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53RecoveryReadiness::ResourceSet" executed in 5s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
