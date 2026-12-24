// docs/Providers/AWS/resources/AppConfig/Application.md
var frontmatter = {
	"id": "Application",
	"title": "Application"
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
var contentHtml = `<h1 id="application">Application</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Application</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Application&quot;,
    group: &quot;AppConfig&quot;,
    properties: ({}) => ({
      Description: &quot;My App Config&quot;,
      Name: &quot;my-appconfig&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Application"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"My App Config"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-appconfig"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/createapplicationcommandinput.html">CreateApplicationCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ConfigurationProfile.md">AppConfig Configuration Profile</a></li>
<li><a href="./Deployment.md">AppConfig Deployment</a></li>
<li><a href="./ExtensionAssociation.md">AppConfig Extension Association</a></li>
<li><a href="./HostedConfigurationVersion.md">AppConfig Hosted Configuration Version</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::Application
" style="position: relative;">gc l -t AppConfig::Application
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Application from aws                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig                                                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Description: My App Config                                                │
│   Id: tb0arg6                                                               │
│   Name: my-appconfig                                                        │
│   Tags:                                                                     │
│     Name: my-appconfig                                                      │
│     gc-created-by-provider: aws                                             │
│     gc-managed-by: grucloud                                                 │
│     gc-project-name: appconfig-simple                                       │
│     gc-stage: dev                                                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────────┬───────────────────────────────────────────────────┤
│ AppConfig::Application │ my-appconfig                                      │
└────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AppConfig::Application&quot; executed in 2s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Application from aws                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig                                                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Description: My App Config                                                │
│   Id: tb0arg6                                                               │
│   Name: my-appconfig                                                        │
│   Tags:                                                                     │
│     Name: my-appconfig                                                      │
│     gc-created-by-provider: aws                                             │
│     gc-managed-by: grucloud                                                 │
│     gc-project-name: appconfig-simple                                       │
│     gc-stage: dev                                                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────────┬───────────────────────────────────────────────────┤
│ AppConfig::Application │ my-appconfig                                      │
└────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AppConfig::Application" executed in 2s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
