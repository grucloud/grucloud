// docs/Providers/AWS/resources/CloudWatchLogs/LogStream.md
var frontmatter = {
	"id": "LogStream",
	"title": "Log Stream"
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
var contentHtml = `<h1 id="log-stream">Log Stream</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cloudwatch/home?#logsV2:log-groups">Cloud Watch Log Stream</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LogStream&quot;,
    group: &quot;CloudWatchLogs&quot;,
    properties: ({}) => ({
      logStreamName: &quot;my-log-stream&quot;,
    }),
    dependencies: ({}) => ({
      cloudWatchLogGroup: &quot;my-log-group&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LogStream"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">logStreamName</span>: <span class="hljs-string">"my-log-stream"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">cloudWatchLogGroup</span>: <span class="hljs-string">"my-log-group"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-logs/interfaces/createlogstreamcommandinput.html">CreateLogStreamCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchLogs/log-stream">log stream</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/client-vpn-endpoint">client-vpn-endpoint</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./LogGroup.md">CloudWatchLogs LogGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../EC2/ClientVpnEndpoint.md">ClientVpnEndpoint</a></li>
</ul>
<h2 id="list">List</h2>
<p>The log streams can be filtered with the <em>LogStream</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchLogs::LogStream
" style="position: relative;">gc l -t CloudWatchLogs::LogStream
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchLogs::LogStream from aws                                                         │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-log-group::my-log-stream                                                            │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   arn: arn:aws:logs:us-east-1:840541460064:log-group:my-log-group:log-stream:my-log-stream   │
│   creationTime: 1658483852431                                                                │
│   logStreamName: my-log-stream                                                               │
│   storedBytes: 0                                                                             │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────┬─────────────────────────────────────────────────────────────────┤
│ CloudWatchLogs::LogStream │ my-log-group::my-log-stream                                     │
└───────────────────────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatchLogs::LogStream&quot; executed in 6s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchLogs::LogStream from aws                                                         │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-log-group::my-log-stream                                                            │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   arn: arn:aws:logs:us-east-1:840541460064:log-group:my-log-group:log-stream:my-log-stream   │
│   creationTime: 1658483852431                                                                │
│   logStreamName: my-log-stream                                                               │
│   storedBytes: 0                                                                             │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────┬─────────────────────────────────────────────────────────────────┤
│ CloudWatchLogs::LogStream │ my-log-group::my-log-stream                                     │
└───────────────────────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatchLogs::LogStream" executed in 6s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
