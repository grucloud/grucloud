// docs/Providers/AWS/resources/Config/DeliveryChannel.md
var frontmatter = {
	"id": "DeliveryChannel",
	"title": "Delivery Channel"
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
var contentHtml = `<h1 id="delivery-channel">Delivery Channel</h1>
<p>Manages an <a href="https://console.aws.amazon.com/config/home?#/dashboard">Config Delivery Channel</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DeliveryChannel&quot;,
    group: &quot;Config&quot;,
    properties: ({}) => ({
      name: &quot;default&quot;,
    }),
    dependencies: ({ config }) => ({
      configurationRecorder: &quot;default&quot;,
      s3Bucket: \`config-bucket-\${config.accountId()}\`,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DeliveryChannel"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Config"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"default"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">configurationRecorder</span>: <span class="hljs-string">"default"</span>,
      <span class="hljs-attr">s3Bucket</span>: <span class="hljs-string">\`config-bucket-<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-config-service/interfaces/putdeliverychannelcommandinput.html">PutDeliveryChannelCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./ConfigurationRecorder.md">Config ConfigurationRecorder</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ConfigurationRecorderStatus.md">Config Configuration Recorder Status</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Config/config-simple">config simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Config::DeliveryChannel
" style="position: relative;">gc l -t Config::DeliveryChannel
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Config::DeliveryChannel from aws                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   name: default                                                              │
│   s3BucketName: config-bucket-840541460064                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├─────────────────────────┬───────────────────────────────────────────────────┤
│ Config::DeliveryChannel │ default                                           │
└─────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Config::DeliveryChannel&quot; executed in 2s, 113 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Config::DeliveryChannel from aws                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   name: default                                                              │
│   s3BucketName: config-bucket-840541460064                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├─────────────────────────┬───────────────────────────────────────────────────┤
│ Config::DeliveryChannel │ default                                           │
└─────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Config::DeliveryChannel" executed in 2s, 113 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
