// docs/Providers/AWS/resources/Backup/GlobalSettings.md
var frontmatter = {
	"id": "GlobalSettings",
	"title": "GlobalSettings"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="global-settings">GlobalSettings</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Global Settings</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GlobalSettings&quot;,
    group: &quot;Backup&quot;,
    properties: ({}) => ({
      isCrossAccountBackupEnabled: &quot;true&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GlobalSettings"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">isCrossAccountBackupEnabled</span>: <span class="hljs-string">"true"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/updateglobalsettingscommandinput.html">UpdateGlobalSettingsCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::GlobalSettings
" style="position: relative;">gc l -t Backup::GlobalSettings
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Backup::GlobalSettings from aws                                        │
├──────────────────────────────────────────────────────────────────────────┤
│ name: global                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   isCrossAccountBackupEnabled: false                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────────────┬────────────────────────────────────────────────┤
│ Backup::GlobalSettings │ global                                         │
└────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::GlobalSettings&quot; executed in 3s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Backup::GlobalSettings from aws                                        │
├──────────────────────────────────────────────────────────────────────────┤
│ name: global                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   isCrossAccountBackupEnabled: false                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────────────┬────────────────────────────────────────────────┤
│ Backup::GlobalSettings │ global                                         │
└────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::GlobalSettings" executed in 3s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
