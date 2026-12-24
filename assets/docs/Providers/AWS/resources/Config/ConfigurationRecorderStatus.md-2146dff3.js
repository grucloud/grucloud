// docs/Providers/AWS/resources/Config/ConfigurationRecorderStatus.md
var frontmatter = {
	"id": "ConfigurationRecorderStatus",
	"title": "Configuration Recorder"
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
var contentHtml = `<h1 id="configuration-recorder">Configuration Recorder</h1>
<p>Manages an <a href="https://console.aws.amazon.com/config/home?#/dashboard">AWS Config Delivery Channel Status</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConfigurationRecorderStatus&quot;,
    group: &quot;Config&quot;,
    properties: ({}) => ({
      recording: true,
    }),
    dependencies: ({}) => ({
      deliveryChannel: &quot;default&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConfigurationRecorderStatus"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Config"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">recording</span>: <span class="hljs-literal">true</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">deliveryChannel</span>: <span class="hljs-string">"default"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-config-service/interfaces/startconfigurationrecordercommandinput.html">StartConfigurationRecorderCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./DeliveryChannel.md">Config Delivery Channel</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Config/config-simple">config simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Config::ConfigurationRecorderStatus
" style="position: relative;">gc l -t Config::ConfigurationRecorderStatus
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 Config::ConfigurationRecorderStatus from aws                          │
├─────────────────────────────────────────────────────────────────────────┤
│ name: default                                                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   ConfigurationRecorderName: default                                    │
│   lastStartTime: 2022-11-07T22:27:03.104Z                               │
│   lastStatus: PENDING                                                   │
│   lastStatusChangeTime: 2022-11-07T22:27:03.104Z                        │
│   recording: true                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├─────────────────────────────────────┬──────────────────────────────────┤
│ Config::ConfigurationRecorderStatus │ default                          │
└─────────────────────────────────────┴──────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Config::ConfigurationRecorderStatus&quot; executed in 2s, 104 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 Config::ConfigurationRecorderStatus from aws                          │
├─────────────────────────────────────────────────────────────────────────┤
│ name: default                                                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   ConfigurationRecorderName: default                                    │
│   lastStartTime: 2022-11-07T22:27:03.104Z                               │
│   lastStatus: PENDING                                                   │
│   lastStatusChangeTime: 2022-11-07T22:27:03.104Z                        │
│   recording: true                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├─────────────────────────────────────┬──────────────────────────────────┤
│ Config::ConfigurationRecorderStatus │ default                          │
└─────────────────────────────────────┴──────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Config::ConfigurationRecorderStatus" executed in 2s, 104 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
