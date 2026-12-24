// docs/Providers/AWS/resources/Backup/Framework.md
var frontmatter = {
	"id": "Framework",
	"title": "Framework"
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
var contentHtml = `<h1 id="framework">Framework</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Framework</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Framework&quot;,
    group: &quot;Backup&quot;,
    properties: ({}) => ({
      FrameworkControls: [
        {
          ControlInputParameters: [
            {
              ParameterName: &quot;requiredRetentionDays&quot;,
              ParameterValue: &quot;35&quot;,
            },
          ],
          ControlName: &quot;BACKUP_RECOVERY_POINT_MINIMUM_RETENTION_CHECK&quot;,
          ControlScope: {},
        },
        {
          ControlInputParameters: [
            {
              ParameterName: &quot;recoveryPointAgeValue&quot;,
              ParameterValue: &quot;1&quot;,
            },
            {
              ParameterName: &quot;recoveryPointAgeUnit&quot;,
              ParameterValue: &quot;days&quot;,
            },
          ],
          ControlName: &quot;BACKUP_LAST_RECOVERY_POINT_CREATED&quot;,
          ControlScope: {
            ComplianceResourceTypes: [
              &quot;RDS&quot;,
              &quot;S3&quot;,
              &quot;Aurora&quot;,
              &quot;EFS&quot;,
              &quot;EC2&quot;,
              &quot;Storage Gateway&quot;,
              &quot;EBS&quot;,
              &quot;DynamoDB&quot;,
              &quot;FSx&quot;,
              &quot;VirtualMachine&quot;,
            ],
          },
        },
        {
          ControlInputParameters: [
            {
              ParameterName: &quot;maxRetentionDays&quot;,
              ParameterValue: &quot;36500&quot;,
            },
            {
              ParameterName: &quot;minRetentionDays&quot;,
              ParameterValue: &quot;1&quot;,
            },
          ],
          ControlName: &quot;BACKUP_RESOURCES_PROTECTED_BY_BACKUP_VAULT_LOCK&quot;,
          ControlScope: {
            ComplianceResourceTypes: [
              &quot;RDS&quot;,
              &quot;S3&quot;,
              &quot;Aurora&quot;,
              &quot;EFS&quot;,
              &quot;EC2&quot;,
              &quot;Storage Gateway&quot;,
              &quot;EBS&quot;,
              &quot;DynamoDB&quot;,
              &quot;FSx&quot;,
              &quot;VirtualMachine&quot;,
            ],
          },
        },
        {
          ControlInputParameters: [],
          ControlName: &quot;BACKUP_RECOVERY_POINT_ENCRYPTED&quot;,
          ControlScope: {},
        },
        {
          ControlInputParameters: [],
          ControlName: &quot;BACKUP_RESOURCES_PROTECTED_BY_BACKUP_PLAN&quot;,
          ControlScope: {
            ComplianceResourceTypes: [
              &quot;RDS&quot;,
              &quot;S3&quot;,
              &quot;Aurora&quot;,
              &quot;EFS&quot;,
              &quot;EC2&quot;,
              &quot;Storage Gateway&quot;,
              &quot;EBS&quot;,
              &quot;DynamoDB&quot;,
              &quot;FSx&quot;,
              &quot;VirtualMachine&quot;,
            ],
          },
        },
        {
          ControlInputParameters: [],
          ControlName: &quot;BACKUP_RESOURCES_PROTECTED_BY_CROSS_ACCOUNT&quot;,
          ControlScope: {
            ComplianceResourceTypes: [
              &quot;RDS&quot;,
              &quot;S3&quot;,
              &quot;Aurora&quot;,
              &quot;EFS&quot;,
              &quot;EC2&quot;,
              &quot;Storage Gateway&quot;,
              &quot;EBS&quot;,
              &quot;DynamoDB&quot;,
              &quot;FSx&quot;,
              &quot;VirtualMachine&quot;,
            ],
          },
        },
        {
          ControlInputParameters: [],
          ControlName: &quot;BACKUP_RECOVERY_POINT_MANUAL_DELETION_DISABLED&quot;,
          ControlScope: {},
        },
        {
          ControlInputParameters: [
            {
              ParameterName: &quot;requiredFrequencyUnit&quot;,
              ParameterValue: &quot;days&quot;,
            },
            {
              ParameterName: &quot;requiredRetentionDays&quot;,
              ParameterValue: &quot;35&quot;,
            },
            {
              ParameterName: &quot;requiredFrequencyValue&quot;,
              ParameterValue: &quot;1&quot;,
            },
          ],
          ControlName: &quot;BACKUP_PLAN_MIN_FREQUENCY_AND_MIN_RETENTION_CHECK&quot;,
          ControlScope: {},
        },
        {
          ControlInputParameters: [],
          ControlName: &quot;BACKUP_RESOURCES_PROTECTED_BY_CROSS_REGION&quot;,
          ControlScope: {
            ComplianceResourceTypes: [
              &quot;RDS&quot;,
              &quot;S3&quot;,
              &quot;Aurora&quot;,
              &quot;EFS&quot;,
              &quot;EC2&quot;,
              &quot;Storage Gateway&quot;,
              &quot;EBS&quot;,
              &quot;DynamoDB&quot;,
              &quot;FSx&quot;,
              &quot;VirtualMachine&quot;,
            ],
          },
        },
      ],
      FrameworkDescription: &quot;&quot;,
      FrameworkName: &quot;myframework&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Framework"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">FrameworkControls</span>: [
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"requiredRetentionDays"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"35"</span>,
            },
          ],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RECOVERY_POINT_MINIMUM_RETENTION_CHECK"</span>,
          <span class="hljs-title class_">ControlScope</span>: {},
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"recoveryPointAgeValue"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"1"</span>,
            },
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"recoveryPointAgeUnit"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"days"</span>,
            },
          ],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_LAST_RECOVERY_POINT_CREATED"</span>,
          <span class="hljs-title class_">ControlScope</span>: {
            <span class="hljs-title class_">ComplianceResourceTypes</span>: [
              <span class="hljs-string">"RDS"</span>,
              <span class="hljs-string">"S3"</span>,
              <span class="hljs-string">"Aurora"</span>,
              <span class="hljs-string">"EFS"</span>,
              <span class="hljs-string">"EC2"</span>,
              <span class="hljs-string">"Storage Gateway"</span>,
              <span class="hljs-string">"EBS"</span>,
              <span class="hljs-string">"DynamoDB"</span>,
              <span class="hljs-string">"FSx"</span>,
              <span class="hljs-string">"VirtualMachine"</span>,
            ],
          },
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"maxRetentionDays"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"36500"</span>,
            },
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"minRetentionDays"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"1"</span>,
            },
          ],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RESOURCES_PROTECTED_BY_BACKUP_VAULT_LOCK"</span>,
          <span class="hljs-title class_">ControlScope</span>: {
            <span class="hljs-title class_">ComplianceResourceTypes</span>: [
              <span class="hljs-string">"RDS"</span>,
              <span class="hljs-string">"S3"</span>,
              <span class="hljs-string">"Aurora"</span>,
              <span class="hljs-string">"EFS"</span>,
              <span class="hljs-string">"EC2"</span>,
              <span class="hljs-string">"Storage Gateway"</span>,
              <span class="hljs-string">"EBS"</span>,
              <span class="hljs-string">"DynamoDB"</span>,
              <span class="hljs-string">"FSx"</span>,
              <span class="hljs-string">"VirtualMachine"</span>,
            ],
          },
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RECOVERY_POINT_ENCRYPTED"</span>,
          <span class="hljs-title class_">ControlScope</span>: {},
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RESOURCES_PROTECTED_BY_BACKUP_PLAN"</span>,
          <span class="hljs-title class_">ControlScope</span>: {
            <span class="hljs-title class_">ComplianceResourceTypes</span>: [
              <span class="hljs-string">"RDS"</span>,
              <span class="hljs-string">"S3"</span>,
              <span class="hljs-string">"Aurora"</span>,
              <span class="hljs-string">"EFS"</span>,
              <span class="hljs-string">"EC2"</span>,
              <span class="hljs-string">"Storage Gateway"</span>,
              <span class="hljs-string">"EBS"</span>,
              <span class="hljs-string">"DynamoDB"</span>,
              <span class="hljs-string">"FSx"</span>,
              <span class="hljs-string">"VirtualMachine"</span>,
            ],
          },
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RESOURCES_PROTECTED_BY_CROSS_ACCOUNT"</span>,
          <span class="hljs-title class_">ControlScope</span>: {
            <span class="hljs-title class_">ComplianceResourceTypes</span>: [
              <span class="hljs-string">"RDS"</span>,
              <span class="hljs-string">"S3"</span>,
              <span class="hljs-string">"Aurora"</span>,
              <span class="hljs-string">"EFS"</span>,
              <span class="hljs-string">"EC2"</span>,
              <span class="hljs-string">"Storage Gateway"</span>,
              <span class="hljs-string">"EBS"</span>,
              <span class="hljs-string">"DynamoDB"</span>,
              <span class="hljs-string">"FSx"</span>,
              <span class="hljs-string">"VirtualMachine"</span>,
            ],
          },
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RECOVERY_POINT_MANUAL_DELETION_DISABLED"</span>,
          <span class="hljs-title class_">ControlScope</span>: {},
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"requiredFrequencyUnit"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"days"</span>,
            },
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"requiredRetentionDays"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"35"</span>,
            },
            {
              <span class="hljs-title class_">ParameterName</span>: <span class="hljs-string">"requiredFrequencyValue"</span>,
              <span class="hljs-title class_">ParameterValue</span>: <span class="hljs-string">"1"</span>,
            },
          ],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_PLAN_MIN_FREQUENCY_AND_MIN_RETENTION_CHECK"</span>,
          <span class="hljs-title class_">ControlScope</span>: {},
        },
        {
          <span class="hljs-title class_">ControlInputParameters</span>: [],
          <span class="hljs-title class_">ControlName</span>: <span class="hljs-string">"BACKUP_RESOURCES_PROTECTED_BY_CROSS_REGION"</span>,
          <span class="hljs-title class_">ControlScope</span>: {
            <span class="hljs-title class_">ComplianceResourceTypes</span>: [
              <span class="hljs-string">"RDS"</span>,
              <span class="hljs-string">"S3"</span>,
              <span class="hljs-string">"Aurora"</span>,
              <span class="hljs-string">"EFS"</span>,
              <span class="hljs-string">"EC2"</span>,
              <span class="hljs-string">"Storage Gateway"</span>,
              <span class="hljs-string">"EBS"</span>,
              <span class="hljs-string">"DynamoDB"</span>,
              <span class="hljs-string">"FSx"</span>,
              <span class="hljs-string">"VirtualMachine"</span>,
            ],
          },
        },
      ],
      <span class="hljs-title class_">FrameworkDescription</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">FrameworkName</span>: <span class="hljs-string">"myframework"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/createframeworkcommandinput.html">CreateFrameworkCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Selection.md">Backup Selection</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::Framework
" style="position: relative;">gc l -t Backup::Framework
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::Framework from aws                                         │
├──────────────────────────────────────────────────────────────────────┤
│ name: myframework                                                    │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreationTime: 2022-10-26T21:41:07.454Z                             │
│   DeploymentStatus: FAILED                                           │
│   FrameworkArn: arn:aws:backup:us-east-1:840541460064:framework:myf… │
│   FrameworkControls:                                                 │
│     - ControlInputParameters:                                        │
│         - ParameterName: requiredRetentionDays                       │
│           ParameterValue: 35                                         │
│       ControlName: BACKUP_RECOVERY_POINT_MINIMUM_RETENTION_CHECK     │
│       ControlScope:                                                  │
│     - ControlInputParameters:                                        │
│         - ParameterName: recoveryPointAgeValue                       │
│           ParameterValue: 1                                          │
│         - ParameterName: recoveryPointAgeUnit                        │
│           ParameterValue: days                                       │
│       ControlName: BACKUP_LAST_RECOVERY_POINT_CREATED                │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - &quot;RDS&quot;                                                    │
│           - &quot;S3&quot;                                                     │
│           - &quot;Aurora&quot;                                                 │
│           - &quot;EFS&quot;                                                    │
│           - &quot;EC2&quot;                                                    │
│           - &quot;Storage Gateway&quot;                                        │
│           - &quot;EBS&quot;                                                    │
│           - &quot;DynamoDB&quot;                                               │
│           - &quot;FSx&quot;                                                    │
│           - &quot;VirtualMachine&quot;                                         │
│     - ControlInputParameters:                                        │
│         - ParameterName: maxRetentionDays                            │
│           ParameterValue: 36500                                      │
│         - ParameterName: minRetentionDays                            │
│           ParameterValue: 1                                          │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_BACKUP_VAULT_LOCK   │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - &quot;RDS&quot;                                                    │
│           - &quot;S3&quot;                                                     │
│           - &quot;Aurora&quot;                                                 │
│           - &quot;EFS&quot;                                                    │
│           - &quot;EC2&quot;                                                    │
│           - &quot;Storage Gateway&quot;                                        │
│           - &quot;EBS&quot;                                                    │
│           - &quot;DynamoDB&quot;                                               │
│           - &quot;FSx&quot;                                                    │
│           - &quot;VirtualMachine&quot;                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RECOVERY_POINT_ENCRYPTED                   │
│       ControlScope:                                                  │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_BACKUP_PLAN         │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - &quot;RDS&quot;                                                    │
│           - &quot;S3&quot;                                                     │
│           - &quot;Aurora&quot;                                                 │
│           - &quot;EFS&quot;                                                    │
│           - &quot;EC2&quot;                                                    │
│           - &quot;Storage Gateway&quot;                                        │
│           - &quot;EBS&quot;                                                    │
│           - &quot;DynamoDB&quot;                                               │
│           - &quot;FSx&quot;                                                    │
│           - &quot;VirtualMachine&quot;                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_CROSS_ACCOUNT       │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - &quot;RDS&quot;                                                    │
│           - &quot;S3&quot;                                                     │
│           - &quot;Aurora&quot;                                                 │
│           - &quot;EFS&quot;                                                    │
│           - &quot;EC2&quot;                                                    │
│           - &quot;Storage Gateway&quot;                                        │
│           - &quot;EBS&quot;                                                    │
│           - &quot;DynamoDB&quot;                                               │
│           - &quot;FSx&quot;                                                    │
│           - &quot;VirtualMachine&quot;                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RECOVERY_POINT_MANUAL_DELETION_DISABLED    │
│       ControlScope:                                                  │
│     - ControlInputParameters:                                        │
│         - ParameterName: requiredFrequencyUnit                       │
│           ParameterValue: days                                       │
│         - ParameterName: requiredRetentionDays                       │
│           ParameterValue: 35                                         │
│         - ParameterName: requiredFrequencyValue                      │
│           ParameterValue: 1                                          │
│       ControlName: BACKUP_PLAN_MIN_FREQUENCY_AND_MIN_RETENTION_CHECK │
│       ControlScope:                                                  │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_CROSS_REGION        │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - &quot;RDS&quot;                                                    │
│           - &quot;S3&quot;                                                     │
│           - &quot;Aurora&quot;                                                 │
│           - &quot;EFS&quot;                                                    │
│           - &quot;EC2&quot;                                                    │
│           - &quot;Storage Gateway&quot;                                        │
│           - &quot;EBS&quot;                                                    │
│           - &quot;DynamoDB&quot;                                               │
│           - &quot;FSx&quot;                                                    │
│           - &quot;VirtualMachine&quot;                                         │
│   FrameworkDescription:                                              │
│   FrameworkName: myframework                                         │
│   FrameworkStatus: INACTIVE                                          │
│   NumberOfControls: 9                                                │
│   Tags:                                                              │
│     Name: myframework                                                │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: backup-simple                                   │
│     gc-stage: dev                                                    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────┬─────────────────────────────────────────────────┤
│ Backup::Framework │ myframework                                     │
└───────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Backup::Framework&quot; executed in 3s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 Backup::Framework from aws                                         │
├──────────────────────────────────────────────────────────────────────┤
│ name: myframework                                                    │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreationTime: 2022-10-26T21:41:07.454Z                             │
│   DeploymentStatus: FAILED                                           │
│   FrameworkArn: arn:aws:backup:us-east-1:840541460064:framework:myf… │
│   FrameworkControls:                                                 │
│     - ControlInputParameters:                                        │
│         - ParameterName: requiredRetentionDays                       │
│           ParameterValue: 35                                         │
│       ControlName: BACKUP_RECOVERY_POINT_MINIMUM_RETENTION_CHECK     │
│       ControlScope:                                                  │
│     - ControlInputParameters:                                        │
│         - ParameterName: recoveryPointAgeValue                       │
│           ParameterValue: 1                                          │
│         - ParameterName: recoveryPointAgeUnit                        │
│           ParameterValue: days                                       │
│       ControlName: BACKUP_LAST_RECOVERY_POINT_CREATED                │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - "RDS"                                                    │
│           - "S3"                                                     │
│           - "Aurora"                                                 │
│           - "EFS"                                                    │
│           - "EC2"                                                    │
│           - "Storage Gateway"                                        │
│           - "EBS"                                                    │
│           - "DynamoDB"                                               │
│           - "FSx"                                                    │
│           - "VirtualMachine"                                         │
│     - ControlInputParameters:                                        │
│         - ParameterName: maxRetentionDays                            │
│           ParameterValue: 36500                                      │
│         - ParameterName: minRetentionDays                            │
│           ParameterValue: 1                                          │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_BACKUP_VAULT_LOCK   │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - "RDS"                                                    │
│           - "S3"                                                     │
│           - "Aurora"                                                 │
│           - "EFS"                                                    │
│           - "EC2"                                                    │
│           - "Storage Gateway"                                        │
│           - "EBS"                                                    │
│           - "DynamoDB"                                               │
│           - "FSx"                                                    │
│           - "VirtualMachine"                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RECOVERY_POINT_ENCRYPTED                   │
│       ControlScope:                                                  │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_BACKUP_PLAN         │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - "RDS"                                                    │
│           - "S3"                                                     │
│           - "Aurora"                                                 │
│           - "EFS"                                                    │
│           - "EC2"                                                    │
│           - "Storage Gateway"                                        │
│           - "EBS"                                                    │
│           - "DynamoDB"                                               │
│           - "FSx"                                                    │
│           - "VirtualMachine"                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_CROSS_ACCOUNT       │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - "RDS"                                                    │
│           - "S3"                                                     │
│           - "Aurora"                                                 │
│           - "EFS"                                                    │
│           - "EC2"                                                    │
│           - "Storage Gateway"                                        │
│           - "EBS"                                                    │
│           - "DynamoDB"                                               │
│           - "FSx"                                                    │
│           - "VirtualMachine"                                         │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RECOVERY_POINT_MANUAL_DELETION_DISABLED    │
│       ControlScope:                                                  │
│     - ControlInputParameters:                                        │
│         - ParameterName: requiredFrequencyUnit                       │
│           ParameterValue: days                                       │
│         - ParameterName: requiredRetentionDays                       │
│           ParameterValue: 35                                         │
│         - ParameterName: requiredFrequencyValue                      │
│           ParameterValue: 1                                          │
│       ControlName: BACKUP_PLAN_MIN_FREQUENCY_AND_MIN_RETENTION_CHECK │
│       ControlScope:                                                  │
│     - ControlInputParameters: []                                     │
│       ControlName: BACKUP_RESOURCES_PROTECTED_BY_CROSS_REGION        │
│       ControlScope:                                                  │
│         ComplianceResourceTypes:                                     │
│           - "RDS"                                                    │
│           - "S3"                                                     │
│           - "Aurora"                                                 │
│           - "EFS"                                                    │
│           - "EC2"                                                    │
│           - "Storage Gateway"                                        │
│           - "EBS"                                                    │
│           - "DynamoDB"                                               │
│           - "FSx"                                                    │
│           - "VirtualMachine"                                         │
│   FrameworkDescription:                                              │
│   FrameworkName: myframework                                         │
│   FrameworkStatus: INACTIVE                                          │
│   NumberOfControls: 9                                                │
│   Tags:                                                              │
│     Name: myframework                                                │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: backup-simple                                   │
│     gc-stage: dev                                                    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────┬─────────────────────────────────────────────────┤
│ Backup::Framework │ myframework                                     │
└───────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Backup::Framework" executed in 3s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
