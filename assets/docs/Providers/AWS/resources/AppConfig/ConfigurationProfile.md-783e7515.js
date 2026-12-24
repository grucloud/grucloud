// docs/Providers/AWS/resources/AppConfig/ConfigurationProfile.md
var frontmatter = {
	"id": "ConfigurationProfile",
	"title": "Configuration Profile"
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
var contentHtml = `<h1 id="configuration-profile">Configuration Profile</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Configuration Profile</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConfigurationProfile&quot;,
    group: &quot;AppConfig&quot;,
    properties: ({}) => ({
      Description: &quot;my configuration profile&quot;,
      LocationUri: &quot;hosted&quot;,
      Name: &quot;my-profile&quot;,
      Type: &quot;AWS.AppConfig.FeatureFlags&quot;,
    }),
    dependencies: ({}) => ({
      application: &quot;my-appconfig&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConfigurationProfile"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"my configuration profile"</span>,
      <span class="hljs-title class_">LocationUri</span>: <span class="hljs-string">"hosted"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-profile"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"AWS.AppConfig.FeatureFlags"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">application</span>: <span class="hljs-string">"my-appconfig"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/createconfigurationprofilecommandinput.html">CreateConfigurationProfileCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">AppConfig Application</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h1 id="used-by">Used By</h1>
<ul>
<li><a href="./Deployment.md">AppConfig Deployment</a></li>
<li><a href="./ExtensionAssociation.md">AppConfig Extension Association</a></li>
<li><a href="./HostedConfigurationVersion.md">AppConfig Hosted Configuration Version</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::ConfigurationProfile
" style="position: relative;">gc l -t AppConfig::ConfigurationProfile
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 AppConfig::ConfigurationProfile from aws                               │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::my-profile                                           │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Id: 4jjepdu                                                            │
│   LocationUri: hosted                                                    │
│   Name: my-profile                                                       │
│   Type: AWS.AppConfig.FeatureFlags                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::my-profile                                       │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::profile-freeform                                     │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Id: due8kag                                                            │
│   LocationUri: hosted                                                    │
│   Name: profile-freeform                                                 │
│   Type: AWS.Freeform                                                     │
│   Tags:                                                                  │
│     Name: my-appconfig::profile-freeform                                 │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────────┬───────────────────────────────────────┤
│ AppConfig::ConfigurationProfile │ my-appconfig::my-profile              │
│                                 │ my-appconfig::profile-freeform        │
└─────────────────────────────────┴───────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t AppConfig::ConfigurationProfile&quot; executed in 6s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 AppConfig::ConfigurationProfile from aws                               │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::my-profile                                           │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Id: 4jjepdu                                                            │
│   LocationUri: hosted                                                    │
│   Name: my-profile                                                       │
│   Type: AWS.AppConfig.FeatureFlags                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::my-profile                                       │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::profile-freeform                                     │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Id: due8kag                                                            │
│   LocationUri: hosted                                                    │
│   Name: profile-freeform                                                 │
│   Type: AWS.Freeform                                                     │
│   Tags:                                                                  │
│     Name: my-appconfig::profile-freeform                                 │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────────┬───────────────────────────────────────┤
│ AppConfig::ConfigurationProfile │ my-appconfig::my-profile              │
│                                 │ my-appconfig::profile-freeform        │
└─────────────────────────────────┴───────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t AppConfig::ConfigurationProfile" executed in 6s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
