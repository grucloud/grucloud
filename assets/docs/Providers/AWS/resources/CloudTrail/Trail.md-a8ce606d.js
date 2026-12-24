// docs/Providers/AWS/resources/CloudTrail/Trail.md
var frontmatter = {
	"id": "CloudTrail",
	"title": "CloudTrail"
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
var contentHtml = `<h1 id="cloud-trail">CloudTrail</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cloudtrail/home?#/">Cloud Trail</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Trail&quot;,
    group: &quot;CloudTrail&quot;,
    name: &quot;my-trail&quot;,
    dependencies: () => ({
      s3Bucket: &quot;my-cloudtrail&quot;,
      logsGroup: &quot;my-logs-group&quot;,
      logsRole: &quot;my-logs-group-role&quot;,
      kmsKey: &quot;my-key&quot;
      snsTopic: &quot;my-sns-topic&quot;
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Trail"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudTrail"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-trail"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">s3Bucket</span>: <span class="hljs-string">"my-cloudtrail"</span>,
      <span class="hljs-attr">logsGroup</span>: <span class="hljs-string">"my-logs-group"</span>,
      <span class="hljs-attr">logsRole</span>: <span class="hljs-string">"my-logs-group-role"</span>,
      <span class="hljs-attr">kmsKey</span>: <span class="hljs-string">"my-key"</span>
      <span class="hljs-attr">snsTopic</span>: <span class="hljs-string">"my-sns-topic"</span>
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudtrail/interfaces/createtrailcommandinput.html">CreateTrailCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudTrail/cloudtrail-simple">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/S3/s3-eventbridge">serverless-patterns s3-eventbridge</a></li>
</ul>
<h2 id="list">List</h2>
<p>The trails can be filtered with the <em>Trail</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Trail
" style="position: relative;">gc l -t Trail
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudTrail::Trail from aws                                                           │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: CloudTrailForS3ImagePushEvents                                                   │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   EventSelectors:                                                                      │
│     - DataResources: []                                                                │
│       ExcludeManagementEventSources: []                                                │
│       IncludeManagementEvents: true                                                    │
│       ReadWriteType: All                                                               │
│   HasCustomEventSelectors: false                                                       │
│   HasInsightSelectors: false                                                           │
│   HomeRegion: us-east-1                                                                │
│   IncludeGlobalServiceEvents: true                                                     │
│   IsMultiRegionTrail: true                                                             │
│   IsOrganizationTrail: false                                                           │
│   LogFileValidationEnabled: false                                                      │
│   Name: CloudTrailForS3ImagePushEvents                                                 │
│   S3BucketName: grucloud-s3-event-bridge-logs                                          │
│   TrailARN: arn:aws:cloudtrail:us-east-1:840541460064:trail/CloudTrailForS3ImagePushE… │
│   TagsList:                                                                            │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-project-name                                                             │
│       Value: cloudtrail-simple                                                         │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: Name                                                                        │
│       Value: CloudTrailForS3ImagePushEvents                                            │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                   │
├───────────────────┬───────────────────────────────────────────────────────────────────┤
│ CloudTrail::Trail │ CloudTrailForS3ImagePushEvents                                    │
└───────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Trail&quot; executed in 6s, 109 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudTrail::Trail from aws                                                           │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: CloudTrailForS3ImagePushEvents                                                   │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   EventSelectors:                                                                      │
│     - DataResources: []                                                                │
│       ExcludeManagementEventSources: []                                                │
│       IncludeManagementEvents: true                                                    │
│       ReadWriteType: All                                                               │
│   HasCustomEventSelectors: false                                                       │
│   HasInsightSelectors: false                                                           │
│   HomeRegion: us-east-1                                                                │
│   IncludeGlobalServiceEvents: true                                                     │
│   IsMultiRegionTrail: true                                                             │
│   IsOrganizationTrail: false                                                           │
│   LogFileValidationEnabled: false                                                      │
│   Name: CloudTrailForS3ImagePushEvents                                                 │
│   S3BucketName: grucloud-s3-event-bridge-logs                                          │
│   TrailARN: arn:aws:cloudtrail:us-east-1:840541460064:trail/CloudTrailForS3ImagePushE… │
│   TagsList:                                                                            │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-project-name                                                             │
│       Value: cloudtrail-simple                                                         │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: Name                                                                        │
│       Value: CloudTrailForS3ImagePushEvents                                            │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                   │
├───────────────────┬───────────────────────────────────────────────────────────────────┤
│ CloudTrail::Trail │ CloudTrailForS3ImagePushEvents                                    │
└───────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Trail" executed in 6s, 109 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
