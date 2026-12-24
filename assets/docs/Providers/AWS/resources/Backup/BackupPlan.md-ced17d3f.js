// docs/Providers/AWS/resources/Backup/BackupPlan.md
var frontmatter = {
	"id": "BackupPlan",
	"title": "BackupPlan"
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
var contentHtml = `<h1 id="backup-plan">BackupPlan</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Plan</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BackupPlan&quot;,
    group: &quot;Backup&quot;,
    properties: ({}) => ({
      BackupPlanName: &quot;my-backup-plan&quot;,
      Rules: [
        {
          CompletionWindowMinutes: 10080,
          Lifecycle: {
            DeleteAfterDays: 35,
          },
          RuleName: &quot;DailyBackups&quot;,
          ScheduleExpression: &quot;cron(0 5 ? * * *)&quot;,
          StartWindowMinutes: 480,
          TargetBackupVaultName: &quot;Default&quot;,
        },
        {
          CompletionWindowMinutes: 10080,
          EnableContinuousBackup: false,
          RuleName: &quot;rule-daily&quot;,
          ScheduleExpression: &quot;cron(0 5 ? * * *)&quot;,
          StartWindowMinutes: 480,
          TargetBackupVaultName: &quot;my-vault&quot;,
        },
      ],
      Tags: {
        mykey: &quot;myvalue&quot;,
      },
    }),
    dependencies: ({}) => ({
      backupVaults: [&quot;my-vault&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BackupPlan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">BackupPlanName</span>: <span class="hljs-string">"my-backup-plan"</span>,
      <span class="hljs-title class_">Rules</span>: [
        {
          <span class="hljs-title class_">CompletionWindowMinutes</span>: <span class="hljs-number">10080</span>,
          <span class="hljs-title class_">Lifecycle</span>: {
            <span class="hljs-title class_">DeleteAfterDays</span>: <span class="hljs-number">35</span>,
          },
          <span class="hljs-title class_">RuleName</span>: <span class="hljs-string">"DailyBackups"</span>,
          <span class="hljs-title class_">ScheduleExpression</span>: <span class="hljs-string">"cron(0 5 ? * * *)"</span>,
          <span class="hljs-title class_">StartWindowMinutes</span>: <span class="hljs-number">480</span>,
          <span class="hljs-title class_">TargetBackupVaultName</span>: <span class="hljs-string">"Default"</span>,
        },
        {
          <span class="hljs-title class_">CompletionWindowMinutes</span>: <span class="hljs-number">10080</span>,
          <span class="hljs-title class_">EnableContinuousBackup</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-title class_">RuleName</span>: <span class="hljs-string">"rule-daily"</span>,
          <span class="hljs-title class_">ScheduleExpression</span>: <span class="hljs-string">"cron(0 5 ? * * *)"</span>,
          <span class="hljs-title class_">StartWindowMinutes</span>: <span class="hljs-number">480</span>,
          <span class="hljs-title class_">TargetBackupVaultName</span>: <span class="hljs-string">"my-vault"</span>,
        },
      ],
      <span class="hljs-title class_">Tags</span>: {
        <span class="hljs-attr">mykey</span>: <span class="hljs-string">"myvalue"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">backupVaults</span>: [<span class="hljs-string">"my-vault"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/createbackupplancommandinput.html">CreateBackupPlanCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./BackupVault.md">Backup Vault</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./BackupSelection.md">Backup Selection</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::BackupPlan
" style="position: relative;">gc l -t Backup::BackupPlan
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupPlan from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-backup-plan                                                 │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupPlanName: my-backup-plan                                     │
│   Rules:                                                             │
│     - CompletionWindowMinutes: 10080                                 │
│       Lifecycle:                                                     │
│         DeleteAfterDays: 35                                          │
│       RuleId: 2bf1c6af-b6fe-408c-850e-89c7d5c128e9                   │
│       RuleName: DailyBackups                                         │
│       ScheduleExpression: cron(0 5 ? * * *)                          │
│       StartWindowMinutes: 480                                        │
│       TargetBackupVaultName: Default                                 │
│     - CompletionWindowMinutes: 10080                                 │
│       EnableContinuousBackup: false                                  │
│       RuleId: 7728bac1-6495-4a9e-902c-afae23d2a6e3                   │
│       RuleName: rule-daily                                           │
│       ScheduleExpression: cron(0 5 ? * * *)                          │
│       StartWindowMinutes: 480                                        │
│       TargetBackupVaultName: my-vault                                │
│   BackupPlanArn: arn:aws:backup:us-east-1:840541460064:backup-plan:… │
│   BackupPlanId: 72351b1b-e469-4c39-b0c5-b1a04e873371                 │
│   CreationDate: 2022-10-26T21:11:45.293Z                             │
│   VersionId: NTRiY2U1MTYtZDBiNS00ZDZiLTkyZWUtZTQ0Yjc5YmY4NTg0        │
│   Tags:                                                              │
│     Name: my-backup-plan                                             │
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
├────────────────────┬────────────────────────────────────────────────┤
│ Backup::BackupPlan │ my-backup-plan                                 │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::BackupPlan&quot; executed in 4s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::BackupPlan from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-backup-plan                                                 │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   BackupPlanName: my-backup-plan                                     │
│   Rules:                                                             │
│     - CompletionWindowMinutes: 10080                                 │
│       Lifecycle:                                                     │
│         DeleteAfterDays: 35                                          │
│       RuleId: 2bf1c6af-b6fe-408c-850e-89c7d5c128e9                   │
│       RuleName: DailyBackups                                         │
│       ScheduleExpression: cron(0 5 ? * * *)                          │
│       StartWindowMinutes: 480                                        │
│       TargetBackupVaultName: Default                                 │
│     - CompletionWindowMinutes: 10080                                 │
│       EnableContinuousBackup: false                                  │
│       RuleId: 7728bac1-6495-4a9e-902c-afae23d2a6e3                   │
│       RuleName: rule-daily                                           │
│       ScheduleExpression: cron(0 5 ? * * *)                          │
│       StartWindowMinutes: 480                                        │
│       TargetBackupVaultName: my-vault                                │
│   BackupPlanArn: arn:aws:backup:us-east-1:840541460064:backup-plan:… │
│   BackupPlanId: 72351b1b-e469-4c39-b0c5-b1a04e873371                 │
│   CreationDate: 2022-10-26T21:11:45.293Z                             │
│   VersionId: NTRiY2U1MTYtZDBiNS00ZDZiLTkyZWUtZTQ0Yjc5YmY4NTg0        │
│   Tags:                                                              │
│     Name: my-backup-plan                                             │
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
├────────────────────┬────────────────────────────────────────────────┤
│ Backup::BackupPlan │ my-backup-plan                                 │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::BackupPlan" executed in 4s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
