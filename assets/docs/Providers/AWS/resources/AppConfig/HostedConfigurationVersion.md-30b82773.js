// docs/Providers/AWS/resources/AppConfig/HostedConfigurationVersion.md
var frontmatter = {
	"id": "HostedConfigurationVersion",
	"title": "Hosted Configuration Version"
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
var contentHtml = `<h1 id="hosted-configuration-version">Hosted Configuration Version</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Hosted Configuration Version</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HostedConfigurationVersion&quot;,
    group: &quot;AppConfig&quot;,
    properties: ({}) => ({
      Content: &quot;yolo=3&quot;,
      ContentType: &quot;text/plain&quot;,
    }),
    dependencies: ({}) => ({
      configurationProfile: &quot;my-appconfig::profile-freeform&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedConfigurationVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Content</span>: <span class="hljs-string">"yolo=3"</span>,
      <span class="hljs-title class_">ContentType</span>: <span class="hljs-string">"text/plain"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">configurationProfile</span>: <span class="hljs-string">"my-appconfig::profile-freeform"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/createhostedconfigurationversioncommandinput.html">CreateHostedConfigurationVersionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">AppConfig Application</a></li>
<li><a href="./ConfigurationProfile.md">AppConfig Configuration Profile</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::HostedConfigurationVersion
" style="position: relative;">gc l -t AppConfig::HostedConfigurationVersion
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::HostedConfigurationVersion from aws                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::profile-freeform                                     │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   ConfigurationProfileId: due8kag                                        │
│   Content: yolo=3                                                        │
│   ContentType: text/plain                                                │
│   VersionNumber: 1                                                       │
│   Latest: true                                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────────────────┬─────────────────────────────────┤
│ AppConfig::HostedConfigurationVersion │ my-appconfig::profile-freeform  │
└───────────────────────────────────────┴─────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AppConfig::HostedConfigurationVersion&quot; executed in 5s, 94 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::HostedConfigurationVersion from aws                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::profile-freeform                                     │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   ConfigurationProfileId: due8kag                                        │
│   Content: yolo=3                                                        │
│   ContentType: text/plain                                                │
│   VersionNumber: 1                                                       │
│   Latest: true                                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────────────────┬─────────────────────────────────┤
│ AppConfig::HostedConfigurationVersion │ my-appconfig::profile-freeform  │
└───────────────────────────────────────┴─────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AppConfig::HostedConfigurationVersion" executed in 5s, 94 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
