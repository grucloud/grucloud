// docs/Providers/AWS/resources/Backup/RegionSettings.md
var frontmatter = {
	"id": "RegionSettings",
	"title": "RegionSettings"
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
var contentHtml = `<h1 id="region-settings">RegionSettings</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Region Settings</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RegionSettings&quot;,
    group: &quot;Backup&quot;,
    properties: ({}) => ({
      ResourceTypeManagementPreference: {
        DynamoDB: true,
        EFS: true,
      },
      ResourceTypeOptInPreference: {
        Aurora: true,
        DocumentDB: true,
        DynamoDB: true,
        EBS: true,
        EC2: true,
        EFS: true,
        FSx: true,
        Neptune: true,
        RDS: true,
        S3: true,
        &quot;Storage Gateway&quot;: true,
        VirtualMachine: true,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RegionSettings"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ResourceTypeManagementPreference</span>: {
        <span class="hljs-title class_">DynamoDB</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">EFS</span>: <span class="hljs-literal">true</span>,
      },
      <span class="hljs-title class_">ResourceTypeOptInPreference</span>: {
        <span class="hljs-title class_">Aurora</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">DocumentDB</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">DynamoDB</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">EBS</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">EC2</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">EFS</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">FSx</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">Neptune</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">RDS</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">S3</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-string">"Storage Gateway"</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">VirtualMachine</span>: <span class="hljs-literal">true</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/updateregionsettingscommandinput.html">UpdateRegionSettingsCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::RegionSettings
" style="position: relative;">gc l -t Backup::RegionSettings
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Backup::RegionSettings from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: region                                                                      │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ResourceTypeManagementPreference:                                               │
│     DynamoDB: true                                                                │
│     EFS: true                                                                     │
│   ResourceTypeOptInPreference:                                                    │
│     Aurora: true                                                                  │
│     DocumentDB: true                                                              │
│     DynamoDB: true                                                                │
│     EBS: true                                                                     │
│     EC2: true                                                                     │
│     EFS: true                                                                     │
│     FSx: true                                                                     │
│     Neptune: true                                                                 │
│     RDS: true                                                                     │
│     S3: true                                                                      │
│     Storage Gateway: true                                                         │
│     VirtualMachine: true                                                          │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├────────────────────────┬─────────────────────────────────────────────────────────┤
│ Backup::RegionSettings │ region                                                  │
└────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::RegionSettings&quot; executed in 3s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Backup::RegionSettings from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: region                                                                      │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ResourceTypeManagementPreference:                                               │
│     DynamoDB: true                                                                │
│     EFS: true                                                                     │
│   ResourceTypeOptInPreference:                                                    │
│     Aurora: true                                                                  │
│     DocumentDB: true                                                              │
│     DynamoDB: true                                                                │
│     EBS: true                                                                     │
│     EC2: true                                                                     │
│     EFS: true                                                                     │
│     FSx: true                                                                     │
│     Neptune: true                                                                 │
│     RDS: true                                                                     │
│     S3: true                                                                      │
│     Storage Gateway: true                                                         │
│     VirtualMachine: true                                                          │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├────────────────────────┬─────────────────────────────────────────────────────────┤
│ Backup::RegionSettings │ region                                                  │
└────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::RegionSettings" executed in 3s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
