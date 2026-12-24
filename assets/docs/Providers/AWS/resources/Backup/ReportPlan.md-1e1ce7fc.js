// docs/Providers/AWS/resources/Backup/ReportPlan.md
var frontmatter = {
	"id": "ReportPlan",
	"title": "Report Plan"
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
var contentHtml = `<h1 id="report-plan">Report Plan</h1>
<p>Manages a <a href="https://console.aws.amazon.com/backup/home">Backup Report Plan</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ReportPlan&quot;,
    group: &quot;Backup&quot;,
    properties: ({ getId }) => ({
      ReportDeliveryChannel: {
        Formats: [&quot;CSV&quot;, &quot;JSON&quot;],
        S3BucketName: &quot;gc-backup-reportplan-jobs&quot;,
        S3KeyPrefix: &quot;compliance&quot;,
      },
      ReportPlanDescription: &quot;&quot;,
      ReportPlanName: &quot;control_compliance_report_27_10_2022&quot;,
      ReportSetting: {
        FrameworkArns: [
          \`\${getId({
            type: &quot;Framework&quot;,
            group: &quot;Backup&quot;,
            name: &quot;myframework&quot;,
          })}\`,
        ],
        ReportTemplate: &quot;CONTROL_COMPLIANCE_REPORT&quot;,
      },
    }),
    dependencies: ({}) => ({
      s3Bucket: &quot;gc-backup-reportplan-jobs&quot;,
      frameworks: [&quot;myframework&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ReportPlan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Backup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">ReportDeliveryChannel</span>: {
        <span class="hljs-title class_">Formats</span>: [<span class="hljs-string">"CSV"</span>, <span class="hljs-string">"JSON"</span>],
        <span class="hljs-attr">S3BucketName</span>: <span class="hljs-string">"gc-backup-reportplan-jobs"</span>,
        <span class="hljs-attr">S3KeyPrefix</span>: <span class="hljs-string">"compliance"</span>,
      },
      <span class="hljs-title class_">ReportPlanDescription</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">ReportPlanName</span>: <span class="hljs-string">"control_compliance_report_27_10_2022"</span>,
      <span class="hljs-title class_">ReportSetting</span>: {
        <span class="hljs-title class_">FrameworkArns</span>: [
          <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Framework"</span>,
            group: <span class="hljs-string">"Backup"</span>,
            name: <span class="hljs-string">"myframework"</span>,
          })}</span>\`</span>,
        ],
        <span class="hljs-title class_">ReportTemplate</span>: <span class="hljs-string">"CONTROL_COMPLIANCE_REPORT"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">s3Bucket</span>: <span class="hljs-string">"gc-backup-reportplan-jobs"</span>,
      <span class="hljs-attr">frameworks</span>: [<span class="hljs-string">"myframework"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-backup/interfaces/createreportplancommandinput.html">CreateReportPlanCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Backup/backup-simple">backup simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Backup::ReportPlan
" style="position: relative;">gc l -t Backup::ReportPlan
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 2 Backup::ReportPlan from aws                                          │
├────────────────────────────────────────────────────────────────────────┤
│ name: backup_jobs_report_27_10_2022                                    │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   CreationTime: 2022-10-27T14:28:40.647Z                               │
│   DeploymentStatus: COMPLETED                                          │
│   ReportDeliveryChannel:                                               │
│     Formats:                                                           │
│       - &quot;CSV&quot;                                                          │
│       - &quot;JSON&quot;                                                         │
│     S3BucketName: gc-backup-reportplan-jobs                            │
│     S3KeyPrefix: jobs-report                                           │
│   ReportPlanArn: arn:aws:backup:us-east-1:840541460064:report-plan:ba… │
│   ReportPlanDescription:                                               │
│   ReportPlanName: backup_jobs_report_27_10_2022                        │
│   ReportSetting:                                                       │
│     FrameworkArns: []                                                  │
│     NumberOfFrameworks: 0                                              │
│     ReportTemplate: BACKUP_JOB_REPORT                                  │
│   Tags:                                                                │
│     Name: backup_jobs_report_27_10_2022                                │
│     gc-created-by-provider: aws                                        │
│     gc-managed-by: grucloud                                            │
│     gc-project-name: backup-simple                                     │
│     gc-stage: dev                                                      │
│     mykey: myvalue                                                     │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ name: control_compliance_report_27_10_2022                             │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   CreationTime: 2022-10-27T14:34:41.886Z                               │
│   DeploymentStatus: COMPLETED                                          │
│   ReportDeliveryChannel:                                               │
│     Formats:                                                           │
│       - &quot;CSV&quot;                                                          │
│       - &quot;JSON&quot;                                                         │
│     S3BucketName: gc-backup-reportplan-jobs                            │
│     S3KeyPrefix: compliance                                            │
│   ReportPlanArn: arn:aws:backup:us-east-1:840541460064:report-plan:co… │
│   ReportPlanDescription:                                               │
│   ReportPlanName: control_compliance_report_27_10_2022                 │
│   ReportSetting:                                                       │
│     FrameworkArns:                                                     │
│       - &quot;arn:aws:backup:us-east-1:840541460064:framework:myframework-… │
│     NumberOfFrameworks: 1                                              │
│     ReportTemplate: CONTROL_COMPLIANCE_REPORT                          │
│   Tags:                                                                │
│     Name: control_compliance_report_27_10_2022                         │
│     gc-created-by-provider: aws                                        │
│     gc-managed-by: grucloud                                            │
│     gc-project-name: backup-simple                                     │
│     gc-stage: dev                                                      │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────┬──────────────────────────────────────────────────┤
│ Backup::ReportPlan │ backup_jobs_report_27_10_2022                    │
│                    │ control_compliance_report_27_10_2022             │
└────────────────────┴──────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t Backup::ReportPlan&quot; executed in 4s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 2 Backup::ReportPlan from aws                                          │
├────────────────────────────────────────────────────────────────────────┤
│ name: backup_jobs_report_27_10_2022                                    │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   CreationTime: 2022-10-27T14:28:40.647Z                               │
│   DeploymentStatus: COMPLETED                                          │
│   ReportDeliveryChannel:                                               │
│     Formats:                                                           │
│       - "CSV"                                                          │
│       - "JSON"                                                         │
│     S3BucketName: gc-backup-reportplan-jobs                            │
│     S3KeyPrefix: jobs-report                                           │
│   ReportPlanArn: arn:aws:backup:us-east-1:840541460064:report-plan:ba… │
│   ReportPlanDescription:                                               │
│   ReportPlanName: backup_jobs_report_27_10_2022                        │
│   ReportSetting:                                                       │
│     FrameworkArns: []                                                  │
│     NumberOfFrameworks: 0                                              │
│     ReportTemplate: BACKUP_JOB_REPORT                                  │
│   Tags:                                                                │
│     Name: backup_jobs_report_27_10_2022                                │
│     gc-created-by-provider: aws                                        │
│     gc-managed-by: grucloud                                            │
│     gc-project-name: backup-simple                                     │
│     gc-stage: dev                                                      │
│     mykey: myvalue                                                     │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ name: control_compliance_report_27_10_2022                             │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   CreationTime: 2022-10-27T14:34:41.886Z                               │
│   DeploymentStatus: COMPLETED                                          │
│   ReportDeliveryChannel:                                               │
│     Formats:                                                           │
│       - "CSV"                                                          │
│       - "JSON"                                                         │
│     S3BucketName: gc-backup-reportplan-jobs                            │
│     S3KeyPrefix: compliance                                            │
│   ReportPlanArn: arn:aws:backup:us-east-1:840541460064:report-plan:co… │
│   ReportPlanDescription:                                               │
│   ReportPlanName: control_compliance_report_27_10_2022                 │
│   ReportSetting:                                                       │
│     FrameworkArns:                                                     │
│       - "arn:aws:backup:us-east-1:840541460064:framework:myframework-… │
│     NumberOfFrameworks: 1                                              │
│     ReportTemplate: CONTROL_COMPLIANCE_REPORT                          │
│   Tags:                                                                │
│     Name: control_compliance_report_27_10_2022                         │
│     gc-created-by-provider: aws                                        │
│     gc-managed-by: grucloud                                            │
│     gc-project-name: backup-simple                                     │
│     gc-stage: dev                                                      │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────┬──────────────────────────────────────────────────┤
│ Backup::ReportPlan │ backup_jobs_report_27_10_2022                    │
│                    │ control_compliance_report_27_10_2022             │
└────────────────────┴──────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t Backup::ReportPlan" executed in 4s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
