// docs/Providers/AWS/resources/EC2/FlowLogs.md
var frontmatter = {
	"id": "FlowLogs",
	"title": "FLow Logs"
};
var toc = { "children": [
	{
		"value": "FlowLogs attached to a VPC",
		"id": "flow-logs-attached-to-a-vpc",
		"level": 3,
		"children": []
	},
	{
		"value": "FlowLogs attached to a subnet",
		"id": "flow-logs-attached-to-a-subnet",
		"level": 3,
		"children": []
	},
	{
		"value": "FlowLogs attached to a network interface",
		"id": "flow-logs-attached-to-a-network-interface",
		"level": 3,
		"children": []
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
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="f-low-logs">FLow Logs</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#vpcs:">Flow Logs</a></p>
<h3 id="flow-logs-attached-to-a-vpc">FlowLogs attached to a VPC</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlowLogs&quot;,
    group: &quot;EC2&quot;,
    name: &quot;flowlog::dns_vpc&quot;,
    properties: ({}) => ({
      TrafficType: &quot;ALL&quot;,
      MaxAggregationInterval: 600,
    }),
    dependencies: ({}) => ({
      vpc: &quot;dns_vpc&quot;,
      iamRole: &quot;dev_endpoint_vpc_flow_logs&quot;,
      cloudWatchLogGroup: &quot;dns_vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlowLogs"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"flowlog::dns_vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">TrafficType</span>: <span class="hljs-string">"ALL"</span>,
      <span class="hljs-title class_">MaxAggregationInterval</span>: <span class="hljs-number">600</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"dns_vpc"</span>,
      <span class="hljs-attr">iamRole</span>: <span class="hljs-string">"dev_endpoint_vpc_flow_logs"</span>,
      <span class="hljs-attr">cloudWatchLogGroup</span>: <span class="hljs-string">"dns_vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="flow-logs-attached-to-a-subnet">FlowLogs attached to a subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlowLogs&quot;,
    group: &quot;EC2&quot;,
    name: &quot;fl4vpc&quot;,
    properties: ({}) => ({
      TrafficType: &quot;ALL&quot;,
      MaxAggregationInterval: 60,
    }),
    dependencies: ({ config }) => ({
      subnet: \`project-vpc::project-subnet-public1-\${config.region}a\`,
      iamRole: &quot;flow-role&quot;,
      cloudWatchLogGroup: &quot;flowlog&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlowLogs"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"fl4vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">TrafficType</span>: <span class="hljs-string">"ALL"</span>,
      <span class="hljs-title class_">MaxAggregationInterval</span>: <span class="hljs-number">60</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">\`project-vpc::project-subnet-public1-<span class="hljs-subst">\${config.region}</span>a\`</span>,
      <span class="hljs-attr">iamRole</span>: <span class="hljs-string">"flow-role"</span>,
      <span class="hljs-attr">cloudWatchLogGroup</span>: <span class="hljs-string">"flowlog"</span>,
    }),
  },
];
</code></pre>
<h3 id="flow-logs-attached-to-a-network-interface">FlowLogs attached to a network interface</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlowLogs&quot;,
    group: &quot;EC2&quot;,
    name: &quot;flowlog-interface&quot;,
    properties: ({}) => ({
      TrafficType: &quot;ALL&quot;,
      MaxAggregationInterval: 60,
    }),
    dependencies: ({}) => ({
      networkInterface: &quot;eni::machine&quot;,
      iamRole: &quot;flow-role&quot;,
      cloudWatchLogGroup: &quot;flowlog&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlowLogs"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"flowlog-interface"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">TrafficType</span>: <span class="hljs-string">"ALL"</span>,
      <span class="hljs-title class_">MaxAggregationInterval</span>: <span class="hljs-number">60</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">networkInterface</span>: <span class="hljs-string">"eni::machine"</span>,
      <span class="hljs-attr">iamRole</span>: <span class="hljs-string">"flow-role"</span>,
      <span class="hljs-attr">cloudWatchLogGroup</span>: <span class="hljs-string">"flowlog"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-vpc">flow log on vpc</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-subnet">flow log on subnet</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-interface">flow log on interface</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-tgw">flow log on transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-vpc-s3">flow log on vpc, s3 destination</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-samples/aws-network-hub-for-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-shared-services-vpc-terraform">hub-and-spoke-with-shared-services-vpc-terraform</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createflowlogscommandinput.html">CreateFlowLogsCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="./Vpc.md">EC2 Vpc</a></li>
<li><a href="./Subnet.md">EC2 Subnet</a></li>
<li><a href="./NetworkInterface.md">EC2 Network Interface</a></li>
<li><a href="./TransitGateway.md">EC2 TransitGateway</a></li>
<li><a href="../Firehose/DeliveryStream.md">Firehose DeliveryStream</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the flow logs with the <em>FlowLogs</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t FlowLogs
" style="position: relative;">gc l -t FlowLogs
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::FlowLogs from aws                                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: fl4vpc                                                                             │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   CreationTime: 2022-07-13T13:36:47.622Z                                                 │
│   DeliverLogsPermissionArn: arn:aws:iam::840541460064:role/flow-role                     │
│   DeliverLogsStatus: SUCCESS                                                             │
│   FlowLogId: fl-041f441c486dde383                                                        │
│   FlowLogStatus: ACTIVE                                                                  │
│   LogGroupName: flowlog                                                                  │
│   ResourceId: vpc-0e407ff55068ed00e                                                      │
│   TrafficType: ALL                                                                       │
│   LogDestinationType: cloud-watch-logs                                                   │
│   LogFormat: \${version} \${account-id} \${interface-id} \${srcaddr} \${dstaddr} \${srcport} … │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: flow-logs-vpc                                                               │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: fl4vpc                                                                      │
│   MaxAggregationInterval: 60                                                             │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├───────────────┬─────────────────────────────────────────────────────────────────────────┤
│ EC2::FlowLogs │ fl4vpc                                                                  │
└───────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t FlowLogs&quot; executed in 4s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::FlowLogs from aws                                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: fl4vpc                                                                             │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   CreationTime: 2022-07-13T13:36:47.622Z                                                 │
│   DeliverLogsPermissionArn: arn:aws:iam::840541460064:role/flow-role                     │
│   DeliverLogsStatus: SUCCESS                                                             │
│   FlowLogId: fl-041f441c486dde383                                                        │
│   FlowLogStatus: ACTIVE                                                                  │
│   LogGroupName: flowlog                                                                  │
│   ResourceId: vpc-0e407ff55068ed00e                                                      │
│   TrafficType: ALL                                                                       │
│   LogDestinationType: cloud-watch-logs                                                   │
│   LogFormat: \${version} \${account-id} \${interface-id} \${srcaddr} \${dstaddr} \${srcport} … │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws                                                                         │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: flow-logs-vpc                                                               │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: fl4vpc                                                                      │
│   MaxAggregationInterval: 60                                                             │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├───────────────┬─────────────────────────────────────────────────────────────────────────┤
│ EC2::FlowLogs │ fl4vpc                                                                  │
└───────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t FlowLogs" executed in 4s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
