// docs/Providers/AWS/resources/Backup/BackupVault.md
var frontmatter = {
	"id": "BackupVault",
	"title": "BackupVault"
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
var contentHtml = `<h1 id="backup-vault">BackupVault</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Vault</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/createbackupvaultcommandinput.html">CreateBackupVaultCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./BackupVaultNotification.md">Backup Vault Notification</a></li>
<li><a href="./BackupVaultLockConfiguration.md">Backup Vault Lock Configuration</a></li>
<li><a href="./BackupVaultPolicy.md">Backup Vault Policy </a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::BackupVault
" style="position: relative;">gc l -t Backup::BackupVault
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 2 Backup::BackupVault from aws                                       │
├──────────────────────────────────────────────────────────────────────┤
│ name: Default                                                        │
│ managedByUs: NO                                                      │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: Default                                           │
│   CreationDate: 2022-10-26T17:23:34.422Z                             │
│   CreatorRequestId: e522a998-5b78-4f0f-819d-84adac80a196             │
│   EncryptionKeyArn: arn:aws:kms:us-east-1:840541460064:key/484c689a… │
│   Locked: false                                                      │
│   NumberOfRecoveryPoints: 0                                          │
│   Tags:                                                              │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: my-vault                                          │
│   CreationDate: 2022-10-26T21:11:42.420Z                             │
│   EncryptionKeyArn: arn:aws:kms:us-east-1:840541460064:key/484c689a… │
│   Locked: true                                                       │
│   MaxRetentionDays: 2                                                │
│   MinRetentionDays: 1                                                │
│   NumberOfRecoveryPoints: 0                                          │
│   Tags:                                                              │
│     Name: my-vault                                                   │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: backup-simple                                   │
│     gc-stage: dev                                                    │
│     mykey: myvalue                                                   │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────┬───────────────────────────────────────────────┤
│ Backup::BackupVault │ Default                                       │
│                     │ my-vault                                      │
└─────────────────────┴───────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t Backup::BackupVault&quot; executed in 5s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 2 Backup::BackupVault from aws                                       │
├──────────────────────────────────────────────────────────────────────┤
│ name: Default                                                        │
│ managedByUs: NO                                                      │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: Default                                           │
│   CreationDate: 2022-10-26T17:23:34.422Z                             │
│   CreatorRequestId: e522a998-5b78-4f0f-819d-84adac80a196             │
│   EncryptionKeyArn: arn:aws:kms:us-east-1:840541460064:key/484c689a… │
│   Locked: false                                                      │
│   NumberOfRecoveryPoints: 0                                          │
│   Tags:                                                              │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultArn: arn:aws:backup:us-east-1:840541460064:backup-vaul… │
│   BackupVaultName: my-vault                                          │
│   CreationDate: 2022-10-26T21:11:42.420Z                             │
│   EncryptionKeyArn: arn:aws:kms:us-east-1:840541460064:key/484c689a… │
│   Locked: true                                                       │
│   MaxRetentionDays: 2                                                │
│   MinRetentionDays: 1                                                │
│   NumberOfRecoveryPoints: 0                                          │
│   Tags:                                                              │
│     Name: my-vault                                                   │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: backup-simple                                   │
│     gc-stage: dev                                                    │
│     mykey: myvalue                                                   │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────┬───────────────────────────────────────────────┤
│ Backup::BackupVault │ Default                                       │
│                     │ my-vault                                      │
└─────────────────────┴───────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t Backup::BackupVault" executed in 5s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
