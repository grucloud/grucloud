// docs/Providers/AWS/resources/Backup/BackupVaultLockConfiguration.md
var frontmatter = {
	"id": "BackupVaultLockConfiguration",
	"title": "Backup Vault Lock Configuration"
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
var contentHtml = `<h1 id="backup-vault-lock-configuration">Backup Vault Lock Configuration</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Vault Lock Configuration</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BackupVaultLockConfiguration&quot;,
    Client: BackupBackupVaultLockConfiguration,
    propertiesDefault: {},
    omitProperties: [&quot;BackupVaultName&quot;],
    inferName: get(&quot;dependenciesSpec.backupVault&quot;),
    dependencies: {
      backupVault: {
        type: &quot;BackupVault&quot;,
        group: GROUP,
        parent: true,
        dependencyId: ({ lives, config }) => pipe([get(&quot;BackupVaultName&quot;)]),
      },
    },
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BackupVaultLockConfiguration"</span>,
    <span class="hljs-title class_">Client</span>: <span class="hljs-title class_">BackupBackupVaultLockConfiguration</span>,
    <span class="hljs-attr">propertiesDefault</span>: {},
    <span class="hljs-attr">omitProperties</span>: [<span class="hljs-string">"BackupVaultName"</span>],
    <span class="hljs-attr">inferName</span>: <span class="hljs-title function_">get</span>(<span class="hljs-string">"dependenciesSpec.backupVault"</span>),
    <span class="hljs-attr">dependencies</span>: {
      <span class="hljs-attr">backupVault</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"BackupVault"</span>,
        <span class="hljs-attr">group</span>: <span class="hljs-variable constant_">GROUP</span>,
        <span class="hljs-attr">parent</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">dependencyId</span>: <span class="hljs-function">(<span class="hljs-params">{ lives, config }</span>) =&gt;</span> <span class="hljs-title function_">pipe</span>([<span class="hljs-title function_">get</span>(<span class="hljs-string">"BackupVaultName"</span>)]),
      },
    },
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/putbackupvaultlockconfigurationcommandinput.html">PutBackupVaultLockConfigurationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./BackupVault.md">Backup Vault</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::BackupVaultLockConfiguration
" style="position: relative;">gc l -t Backup::BackupVaultLockConfiguration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupVaultLockConfiguration from aws                      │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultName: my-vault                                          │
│   MinRetentionDays: 1                                                │
│   MaxRetentionDays: 2                                                │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├──────────────────────────────────────┬──────────────────────────────┤
│ Backup::BackupVaultLockConfiguration │ my-vault                     │
└──────────────────────────────────────┴──────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::BackupVaultLockConfiguration&quot; executed in 4s, 94 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupVaultLockConfiguration from aws                      │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-vault                                                       │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupVaultName: my-vault                                          │
│   MinRetentionDays: 1                                                │
│   MaxRetentionDays: 2                                                │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├──────────────────────────────────────┬──────────────────────────────┤
│ Backup::BackupVaultLockConfiguration │ my-vault                     │
└──────────────────────────────────────┴──────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::BackupVaultLockConfiguration" executed in 4s, 94 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
