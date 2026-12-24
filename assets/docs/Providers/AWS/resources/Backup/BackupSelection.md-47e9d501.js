// docs/Providers/AWS/resources/Backup/BackupSelection.md
var frontmatter = {
	"id": "BackupSelection",
	"title": "Backup Selection"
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
var contentHtml = `<h1 id="backup-selection">Backup Selection</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Selection</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BackupSelection&quot;,
    group: &quot;Backup&quot;,
    properties: ({}) => ({
      Resources: [&quot;arn:aws:ec2:*:*:instance/*&quot;],
      SelectionName: &quot;ec2&quot;,
    }),
    dependencies: ({}) => ({
      backupPlan: &quot;my-backup-plan&quot;,
      iamRole: &quot;AWSBackupDefaultServiceRole&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BackupSelection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Resources</span>: [<span class="hljs-string">"arn:aws:ec2:*:*:instance/*"</span>],
      <span class="hljs-title class_">SelectionName</span>: <span class="hljs-string">"ec2"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">backupPlan</span>: <span class="hljs-string">"my-backup-plan"</span>,
      <span class="hljs-attr">iamRole</span>: <span class="hljs-string">"AWSBackupDefaultServiceRole"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/createbackupselectioncommandinput.html">CreateBackupSelectionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./BackupPlan.md">Backup Plan</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::BackupSelection
" style="position: relative;">gc l -t Backup::BackupSelection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 7/7
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupSelection from aws                                   │
├──────────────────────────────────────────────────────────────────────┤
│ name: ec2                                                            │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   IamRoleArn: arn:aws:iam::840541460064:role/service-role/AWSBackup… │
│   Resources:                                                         │
│     - &quot;arn:aws:ec2:*:*:instance/*&quot;                                   │
│   SelectionName: ec2                                                 │
│   BackupPlanId: 72351b1b-e469-4c39-b0c5-b1a04e873371                 │
│   CreationDate: 2022-10-26T21:11:48.063Z                             │
│   SelectionId: 3d187c13-5d7c-4c63-890d-a45b7cca9410                  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────────┬───────────────────────────────────────────┤
│ Backup::BackupSelection │ ec2                                       │
└─────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::BackupSelection&quot; executed in 6s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 7/7
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupSelection from aws                                   │
├──────────────────────────────────────────────────────────────────────┤
│ name: ec2                                                            │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   IamRoleArn: arn:aws:iam::840541460064:role/service-role/AWSBackup… │
│   Resources:                                                         │
│     - "arn:aws:ec2:*:*:instance/*"                                   │
│   SelectionName: ec2                                                 │
│   BackupPlanId: 72351b1b-e469-4c39-b0c5-b1a04e873371                 │
│   CreationDate: 2022-10-26T21:11:48.063Z                             │
│   SelectionId: 3d187c13-5d7c-4c63-890d-a45b7cca9410                  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────────┬───────────────────────────────────────────┤
│ Backup::BackupSelection │ ec2                                       │
└─────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::BackupSelection" executed in 6s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
