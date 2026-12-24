// docs/Providers/AWS/resources/Firehose/DeliveryStream.md
var frontmatter = {
	"id": "DeliveryStream",
	"title": "DeliveryStream"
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
var contentHtml = `<h1 id="delivery-stream">DeliveryStream</h1>
<p>Manages an <a href="https://console.aws.amazon.com/firehose/home?#/streams">Firehose Delivery Stream</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-firehose/interfaces/createdeliverystreamcommandinput.html">CreateDeliveryStreamCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudWatchLogs/SubscriptionFilter.md">CloudWatchLogs Subscription Filter</a></li>
<li><a href="../EC2/FlowLogs.md">EC2 FlowLogs</a></li>
<li><a href="../ElastiCache/CacheCluster.md">ElastiCache Cluster</a></li>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
<li><a href="../MSK/ClusterV2.md">MSK ClusterV2</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Firehose/firehose-delivery-stream">Step function invoking a Glue job</a></li>
</ul>
<h2 id="list">List</h2>
<p>The delivery stream can be filtered with the <em>Firehose::DeliveryStream</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Firehose::DeliveryStream
" style="position: relative;">gc l -t Firehose::DeliveryStream
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Firehose::DeliveryStream from aws                                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: delivery-stream-s3                                                  │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   CreateTimestamp: 2022-11-03T17:45:31.505Z                               │
│   DeliveryStreamARN: arn:aws:firehose:us-east-1:840541460064:deliverystr… │
│   DeliveryStreamEncryptionConfiguration:                                  │
│     Status: DISABLED                                                      │
│   DeliveryStreamName: delivery-stream-s3                                  │
│   DeliveryStreamStatus: ACTIVE                                            │
│   DeliveryStreamType: DirectPut                                           │
│   HasMoreDestinations: false                                              │
│   VersionId: 1                                                            │
│   S3DestinationDescription:                                               │
│     BucketARN: arn:aws:s3:::gc-firehose-destination                       │
│     BufferingHints:                                                       │
│       IntervalInSeconds: 300                                              │
│       SizeInMBs: 5                                                        │
│     CloudWatchLoggingOptions:                                             │
│       Enabled: true                                                       │
│       LogGroupName: /aws/kinesisfirehose/delivery-stream-s3               │
│       LogStreamName: DestinationDelivery                                  │
│     CompressionFormat: UNCOMPRESSED                                       │
│     EncryptionConfiguration:                                              │
│       NoEncryptionConfig: NoEncryption                                    │
│     ErrorOutputPrefix:                                                    │
│     Prefix:                                                               │
│     RoleARN: arn:aws:iam::840541460064:role/service-role/KinesisFirehose… │
│   ExtendedS3DestinationConfiguration:                                     │
│     BucketARN: arn:aws:s3:::gc-firehose-destination                       │
│     BufferingHints:                                                       │
│       IntervalInSeconds: 300                                              │
│       SizeInMBs: 5                                                        │
│     CloudWatchLoggingOptions:                                             │
│       Enabled: true                                                       │
│       LogGroupName: /aws/kinesisfirehose/delivery-stream-s3               │
│       LogStreamName: DestinationDelivery                                  │
│     CompressionFormat: UNCOMPRESSED                                       │
│     DataFormatConversionConfiguration:                                    │
│       Enabled: false                                                      │
│     EncryptionConfiguration:                                              │
│       NoEncryptionConfig: NoEncryption                                    │
│     ErrorOutputPrefix:                                                    │
│     Prefix:                                                               │
│     ProcessingConfiguration:                                              │
│       Enabled: false                                                      │
│       Processors: []                                                      │
│     RoleARN: arn:aws:iam::840541460064:role/service-role/KinesisFirehose… │
│     S3BackupMode: Disabled                                                │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: flow-logs-firehose                                           │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: LogDeliveryEnabled                                             │
│       Value: true                                                         │
│     - Key: Name                                                           │
│       Value: delivery-stream-s3                                           │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────┬───────────────────────────────────────────────┤
│ Firehose::DeliveryStream │ delivery-stream-s3                            │
└──────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Firehose::DeliveryStream&quot; executed in 4s, 114 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Firehose::DeliveryStream from aws                                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: delivery-stream-s3                                                  │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   CreateTimestamp: 2022-11-03T17:45:31.505Z                               │
│   DeliveryStreamARN: arn:aws:firehose:us-east-1:840541460064:deliverystr… │
│   DeliveryStreamEncryptionConfiguration:                                  │
│     Status: DISABLED                                                      │
│   DeliveryStreamName: delivery-stream-s3                                  │
│   DeliveryStreamStatus: ACTIVE                                            │
│   DeliveryStreamType: DirectPut                                           │
│   HasMoreDestinations: false                                              │
│   VersionId: 1                                                            │
│   S3DestinationDescription:                                               │
│     BucketARN: arn:aws:s3:::gc-firehose-destination                       │
│     BufferingHints:                                                       │
│       IntervalInSeconds: 300                                              │
│       SizeInMBs: 5                                                        │
│     CloudWatchLoggingOptions:                                             │
│       Enabled: true                                                       │
│       LogGroupName: /aws/kinesisfirehose/delivery-stream-s3               │
│       LogStreamName: DestinationDelivery                                  │
│     CompressionFormat: UNCOMPRESSED                                       │
│     EncryptionConfiguration:                                              │
│       NoEncryptionConfig: NoEncryption                                    │
│     ErrorOutputPrefix:                                                    │
│     Prefix:                                                               │
│     RoleARN: arn:aws:iam::840541460064:role/service-role/KinesisFirehose… │
│   ExtendedS3DestinationConfiguration:                                     │
│     BucketARN: arn:aws:s3:::gc-firehose-destination                       │
│     BufferingHints:                                                       │
│       IntervalInSeconds: 300                                              │
│       SizeInMBs: 5                                                        │
│     CloudWatchLoggingOptions:                                             │
│       Enabled: true                                                       │
│       LogGroupName: /aws/kinesisfirehose/delivery-stream-s3               │
│       LogStreamName: DestinationDelivery                                  │
│     CompressionFormat: UNCOMPRESSED                                       │
│     DataFormatConversionConfiguration:                                    │
│       Enabled: false                                                      │
│     EncryptionConfiguration:                                              │
│       NoEncryptionConfig: NoEncryption                                    │
│     ErrorOutputPrefix:                                                    │
│     Prefix:                                                               │
│     ProcessingConfiguration:                                              │
│       Enabled: false                                                      │
│       Processors: []                                                      │
│     RoleARN: arn:aws:iam::840541460064:role/service-role/KinesisFirehose… │
│     S3BackupMode: Disabled                                                │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: flow-logs-firehose                                           │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: LogDeliveryEnabled                                             │
│       Value: true                                                         │
│     - Key: Name                                                           │
│       Value: delivery-stream-s3                                           │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────┬───────────────────────────────────────────────┤
│ Firehose::DeliveryStream │ delivery-stream-s3                            │
└──────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Firehose::DeliveryStream" executed in 4s, 114 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
