// docs/Providers/AWS/resources/Backup/BackupVaultPolicy.md
var frontmatter = {
	"id": "BackupVaultPolicy",
	"title": "Backup Vault Policy"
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
var contentHtml = `<h1 id="backup-vault-policy">Backup Vault Policy</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Vault Policy</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BackupVaultPolicy&quot;,
    group: &quot;Backup&quot;,
    properties: ({ config }) => ({
      Policy: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Effect: &quot;Allow&quot;,
            Principal: {
              AWS: \`arn:aws:iam::\${config.accountId()}:root\`,
            },
            Action: &quot;backup:CopyIntoBackupVault&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      backupVault: &quot;my-vault&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BackupVaultPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Policy</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-attr">AWS</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:root\`</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"backup:CopyIntoBackupVault"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">backupVault</span>: <span class="hljs-string">"my-vault"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/putbackupvaultnotificationscommandinput.html">PutBackupVaultPolicysCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./BackupVault.md">Backup Vault</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::BackupVaultPolicy
" style="position: relative;">gc l -t Backup::BackupVaultPolicy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupVaultPolicy from aws                                 │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: my-vault                                          │
│   Policy:                                                            │
│     Version: 2012-10-17                                              │
│     Statement:                                                       │
│       - Effect: Allow                                                │
│         Principal:                                                   │
│           AWS: arn:aws:iam::840541460064:root                        │
│         Action: backup:CopyIntoBackupVault                           │
│         Resource: *                                                  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────────┬─────────────────────────────────────────┤
│ Backup::BackupVaultPolicy │ my-vault                                │
└───────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::BackupVaultPolicy&quot; executed in 4s, 96 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupVaultPolicy from aws                                 │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: my-vault                                          │
│   Policy:                                                            │
│     Version: 2012-10-17                                              │
│     Statement:                                                       │
│       - Effect: Allow                                                │
│         Principal:                                                   │
│           AWS: arn:aws:iam::840541460064:root                        │
│         Action: backup:CopyIntoBackupVault                           │
│         Resource: *                                                  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────────┬─────────────────────────────────────────┤
│ Backup::BackupVaultPolicy │ my-vault                                │
└───────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::BackupVaultPolicy" executed in 4s, 96 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
