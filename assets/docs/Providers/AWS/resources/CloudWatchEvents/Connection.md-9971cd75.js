// docs/Providers/AWS/resources/CloudWatchEvents/Connection.md
var frontmatter = {
	"id": "Connection",
	"title": "Connection"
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
var contentHtml = `<h1 id="connection">Connection</h1>
<p>Manages an Event Bridge <a href="https://console.aws.amazon.com/events/home?#/eventbuses">Connection</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Connection&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      AuthParameters: {
        ApiKeyAuthParameters: {
          ApiKeyName: &quot;MyWebhook&quot;,
          ApiKeyValue: process.env.MY_CONNECTION_DV_MV_GG2ST_EXZ_API_KEY_VALUE,
        },
      },
      AuthorizationType: &quot;API_KEY&quot;,
      Description: &quot;My connection with an API key&quot;,
      Name: &quot;MyConnection-dvMVGg2stExz&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Connection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AuthParameters</span>: {
        <span class="hljs-title class_">ApiKeyAuthParameters</span>: {
          <span class="hljs-title class_">ApiKeyName</span>: <span class="hljs-string">"MyWebhook"</span>,
          <span class="hljs-title class_">ApiKeyValue</span>: process.<span class="hljs-property">env</span>.<span class="hljs-property">MY_CONNECTION_DV_MV_GG2ST_EXZ_API_KEY_VALUE</span>,
        },
      },
      <span class="hljs-title class_">AuthorizationType</span>: <span class="hljs-string">"API_KEY"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"My connection with an API key"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"MyConnection-dvMVGg2stExz"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-events/interfaces/createconnectioncommandinput.html">CreateConnectionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ApiDestination.md">ApiDestination</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-api-destinations/1-webhook-site">eventbridge-api-destinations webhook-site</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-api-destinations/5-zendesk">eventbridge-api-destinations zendesk</a></li>
</ul>
<h2 id="list">List</h2>
<p>The connections can be filtered with the <em>CloudWatchEvents::Connection</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchEvents::Connection
" style="position: relative;">gc l -t CloudWatchEvents::Connection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::Connection from aws                                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: MyConnection-dvMVGg2stExz                                                          │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   AuthParameters:                                                                        │
│     ApiKeyAuthParameters:                                                                │
│       ApiKeyName: MyWebhook                                                              │
│   AuthorizationType: API_KEY                                                             │
│   ConnectionArn: arn:aws:events:us-east-1:840541460064:connection/MyConnection-dvMVGg2s… │
│   ConnectionState: AUTHORIZED                                                            │
│   CreationTime: 2022-08-05T11:37:09.000Z                                                 │
│   Description: My connection with an API key                                             │
│   LastAuthorizedTime: 2022-08-05T11:37:09.000Z                                           │
│   LastModifiedTime: 2022-08-05T11:37:09.000Z                                             │
│   Name: MyConnection-dvMVGg2stExz                                                        │
│   SecretArn: arn:aws:secretsmanager:us-east-1:840541460064:secret:events!connection/MyC… │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────┬──────────────────────────────────────────────────────────┤
│ CloudWatchEvents::Connection │ MyConnection-dvMVGg2stExz                                │
└──────────────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatchEvents::Connection&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::Connection from aws                                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: MyConnection-dvMVGg2stExz                                                          │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   AuthParameters:                                                                        │
│     ApiKeyAuthParameters:                                                                │
│       ApiKeyName: MyWebhook                                                              │
│   AuthorizationType: API_KEY                                                             │
│   ConnectionArn: arn:aws:events:us-east-1:840541460064:connection/MyConnection-dvMVGg2s… │
│   ConnectionState: AUTHORIZED                                                            │
│   CreationTime: 2022-08-05T11:37:09.000Z                                                 │
│   Description: My connection with an API key                                             │
│   LastAuthorizedTime: 2022-08-05T11:37:09.000Z                                           │
│   LastModifiedTime: 2022-08-05T11:37:09.000Z                                             │
│   Name: MyConnection-dvMVGg2stExz                                                        │
│   SecretArn: arn:aws:secretsmanager:us-east-1:840541460064:secret:events!connection/MyC… │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────┬──────────────────────────────────────────────────────────┤
│ CloudWatchEvents::Connection │ MyConnection-dvMVGg2stExz                                │
└──────────────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatchEvents::Connection" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
