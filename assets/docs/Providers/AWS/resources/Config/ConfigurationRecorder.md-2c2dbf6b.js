// docs/Providers/AWS/resources/Config/ConfigurationRecorder.md
var frontmatter = {
	"id": "ConfigurationRecorder",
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
var contentHtml = `<h1 id="configuration-recorder">Configuration Recorder</h1>
<p>Manages an <a href="https://console.aws.amazon.com/config/home?#/dashboard">AWS ConfigConfiguration Recorder</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConfigurationRecorder&quot;,
    group: &quot;Config&quot;,
    properties: ({ config }) => ({
      name: &quot;default&quot;,
      recordingGroup: {
        allSupported: true,
        includeGlobalResourceTypes: false,
        resourceTypes: [],
      },
      roleARN: \`arn:aws:iam::\${config.accountId()}:role/aws-service-role/config.amazonaws.com/AWSServiceRoleForConfig\`,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConfigurationRecorder"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Config"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"default"</span>,
      <span class="hljs-attr">recordingGroup</span>: {
        <span class="hljs-attr">allSupported</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">includeGlobalResourceTypes</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">resourceTypes</span>: [],
      },
      <span class="hljs-attr">roleARN</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:role/aws-service-role/config.amazonaws.com/AWSServiceRoleForConfig\`</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-config-service/interfaces/putconfigurationrecordercommandinput.html">PutConfigurationRecorderCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./DeliveryChannel.md">Config Delivery Channel</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Config/config-simple">config simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Config::ConfigurationRecorder
" style="position: relative;">gc l -t Config::ConfigurationRecorder
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Config::ConfigurationRecorder from aws                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   name: default                                                              │
│   recordingGroup:                                                            │
│     allSupported: true                                                       │
│     includeGlobalResourceTypes: false                                        │
│     resourceTypes: []                                                        │
│   roleARN: arn:aws:iam::840541460064:role/aws-service-role/config.amazonaws… │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────────────────────────┬─────────────────────────────────────────────┤
│ Config::ConfigurationRecorder │ default                                     │
└───────────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Config::ConfigurationRecorder&quot; executed in 3s, 115 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Config::ConfigurationRecorder from aws                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   name: default                                                              │
│   recordingGroup:                                                            │
│     allSupported: true                                                       │
│     includeGlobalResourceTypes: false                                        │
│     resourceTypes: []                                                        │
│   roleARN: arn:aws:iam::840541460064:role/aws-service-role/config.amazonaws… │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────────────────────────┬─────────────────────────────────────────────┤
│ Config::ConfigurationRecorder │ default                                     │
└───────────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Config::ConfigurationRecorder" executed in 3s, 115 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
