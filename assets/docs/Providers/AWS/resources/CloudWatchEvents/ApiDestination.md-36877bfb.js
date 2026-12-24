// docs/Providers/AWS/resources/CloudWatchEvents/ApiDestination.md
var frontmatter = {
	"id": "ApiDestination",
	"title": "Api Destination"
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="api-destination">Api Destination</h1>
<p>Manages an Event Bridge <a href="https://console.aws.amazon.com/events/home?#/eventbuses">Api Destination</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ApiDestination&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      HttpMethod: &quot;POST&quot;,
      InvocationEndpoint: &quot;https://grucloud.com&quot;,
      InvocationRateLimitPerSecond: 300,
      Name: &quot;my-api&quot;,
    }),
    dependencies: () => ({
      connection: &quot;MyConnection-dvMVGg2stExz&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ApiDestination"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">HttpMethod</span>: <span class="hljs-string">"POST"</span>,
      <span class="hljs-title class_">InvocationEndpoint</span>: <span class="hljs-string">"https://grucloud.com"</span>,
      <span class="hljs-title class_">InvocationRateLimitPerSecond</span>: <span class="hljs-number">300</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-api"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">connection</span>: <span class="hljs-string">"MyConnection-dvMVGg2stExz"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-events/interfaces/createapidestinationcommandinput.html">CreateApiDestinationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Connection.md">CloudWatchEvents Connection</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Target.md">CloudWatchEvents Target</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-api-destinations/1-webhook-site">eventbridge-api-destinations webhook-site</a></li>
</ul>
<h2 id="list">List</h2>
<p>The event buses can be filtered with the <code>CloudWatchEvents::ApiDestination</code> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchEvents::ApiDestination
" style="position: relative;">gc l -t CloudWatchEvents::ApiDestination
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::ApiDestination from aws                                              │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-api                                                                             │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   ApiDestinationArn: arn:aws:events:us-east-1:840541460064:api-destination/my-api/3c373… │
│   ApiDestinationState: ACTIVE                                                            │
│   ConnectionArn: arn:aws:events:us-east-1:840541460064:connection/MyConnection-dvMVGg2s… │
│   CreationTime: 2022-08-05T11:37:11.000Z                                                 │
│   HttpMethod: POST                                                                       │
│   InvocationEndpoint: https://grucloud.com                                               │
│   InvocationRateLimitPerSecond: 300                                                      │
│   LastModifiedTime: 2022-08-05T11:37:11.000Z                                             │
│   Name: my-api                                                                           │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────────┬──────────────────────────────────────────────────────┤
│ CloudWatchEvents::ApiDestination │ my-api                                               │
└──────────────────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatchEvents::ApiDestination&quot; executed in 7s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::ApiDestination from aws                                              │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-api                                                                             │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   ApiDestinationArn: arn:aws:events:us-east-1:840541460064:api-destination/my-api/3c373… │
│   ApiDestinationState: ACTIVE                                                            │
│   ConnectionArn: arn:aws:events:us-east-1:840541460064:connection/MyConnection-dvMVGg2s… │
│   CreationTime: 2022-08-05T11:37:11.000Z                                                 │
│   HttpMethod: POST                                                                       │
│   InvocationEndpoint: https://grucloud.com                                               │
│   InvocationRateLimitPerSecond: 300                                                      │
│   LastModifiedTime: 2022-08-05T11:37:11.000Z                                             │
│   Name: my-api                                                                           │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────────┬──────────────────────────────────────────────────────┤
│ CloudWatchEvents::ApiDestination │ my-api                                               │
└──────────────────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatchEvents::ApiDestination" executed in 7s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
