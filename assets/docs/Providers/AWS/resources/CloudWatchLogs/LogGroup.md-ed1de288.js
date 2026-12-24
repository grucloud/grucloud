// docs/Providers/AWS/resources/CloudWatchLogs/LogGroup.md
var frontmatter = {
	"id": "LogGroup",
	"title": "Log Group"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="log-group">Log Group</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cloudwatch/home?#logsV2:log-groups">Cloud Watch Log Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LogGroup&quot;,
    group: &quot;CloudWatchLogs&quot;,
    name: &quot;loggroupwithkmskey&quot;,
    properties: ({}) => ({
      retentionInDays: 1,
    }),
    dependencies: ({}) => ({
      kmsKey: &quot;kms-key-aws-hub-and-spoke-demo-test&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LogGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"loggroupwithkmskey"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">retentionInDays</span>: <span class="hljs-number">1</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">kmsKey</span>: <span class="hljs-string">"kms-key-aws-hub-and-spoke-demo-test"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-logs/interfaces/createloggroupcommandinput.html">CreateLogGroupCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchLogs/logs">logGroup</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchLogs/loggroup-key">logGroup with KMS key</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../EC2/ClientVpnEndpoint.md">EC2 Client Vpn Endpoint</a></li>
<li><a href="../EC2/FlowLogs.md">EC2 FlowLogs</a></li>
<li><a href="../ECS/Cluster.md">ECS Cluster</a></li>
<li><a href="../ElastiCache/Cluster.md">ElastiCache Cluster</a></li>
<li><a href="./LogStream.md">Log Stream</a></li>
<li><a href="../NetworkFirewall/LoggingConfiguration.md">Network Firewall Logging Configuration</a></li>
</ul>
<h2 id="list">List</h2>
<p>The log groups can be filtered with the <em>LogGroup</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t LogGroup
" style="position: relative;">gc l -t LogGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 9 CloudWatchLogs::LogGroup from aws                                 │
├─────────────────────────────────────────────────────────────────────┤
│ name: /aws/ecs/containerinsights/cluster/performance                │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   logGroupName: /aws/ecs/containerinsights/cluster/performance      │
│   creationTime: 1629683668515                                       │
│   retentionInDays: 1                                                │
│   metricFilterCount: 0                                              │
│   arn: arn:aws:logs:eu-west-2:840541460064:log-group:/aws/ecs/cont… │
│   storedBytes: 0                                                    │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│ name: my-loggroup                                                   │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   logGroupName: my-loggroup                                         │
│   creationTime: 1632310599029                                       │
│   metricFilterCount: 0                                              │
│   arn: arn:aws:logs:eu-west-2:840541460064:log-group:my-loggroup:*  │
│   storedBytes: 0                                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────────┬─────────────────────────────────────────┤
│ CloudWatchLogs::LogGroup │ /aws/ecs/containerinsights/cluster/per… │
│                          │ my-loggroup                             │
└──────────────────────────┴─────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t LogGroup&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 9 CloudWatchLogs::LogGroup from aws                                 │
├─────────────────────────────────────────────────────────────────────┤
│ name: /aws/ecs/containerinsights/cluster/performance                │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   logGroupName: /aws/ecs/containerinsights/cluster/performance      │
│   creationTime: 1629683668515                                       │
│   retentionInDays: 1                                                │
│   metricFilterCount: 0                                              │
│   arn: arn:aws:logs:eu-west-2:840541460064:log-group:/aws/ecs/cont… │
│   storedBytes: 0                                                    │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│ name: my-loggroup                                                   │
│ managedByUs: NO                                                     │
│ live:                                                               │
│   logGroupName: my-loggroup                                         │
│   creationTime: 1632310599029                                       │
│   metricFilterCount: 0                                              │
│   arn: arn:aws:logs:eu-west-2:840541460064:log-group:my-loggroup:*  │
│   storedBytes: 0                                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────────┬─────────────────────────────────────────┤
│ CloudWatchLogs::LogGroup │ /aws/ecs/containerinsights/cluster/per… │
│                          │ my-loggroup                             │
└──────────────────────────┴─────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t LogGroup" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
