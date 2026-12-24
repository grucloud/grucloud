// docs/Providers/AWS/resources/Kinesis/Stream.md
var frontmatter = {
	"id": "Stream",
	"title": "Stream"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="stream">Stream</h1>
<p>Manages a <a href="https://console.aws.amazon.com/kinesis/home?#/streams/list">Kinesis Stream</a>.</p>
<h2 id="example">Example</h2>
<p>Create a Kinesis stream:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Stream&quot;,
    group: &quot;Kinesis&quot;,
    properties: ({}) => ({
      StreamModeDetails: {
        StreamMode: &quot;ON_DEMAND&quot;,
      },
      StreamName: &quot;my-stream&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Stream"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Kinesis"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">StreamModeDetails</span>: {
        <span class="hljs-title class_">StreamMode</span>: <span class="hljs-string">"ON_DEMAND"</span>,
      },
      <span class="hljs-title class_">StreamName</span>: <span class="hljs-string">"my-stream"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Kinesis/kinesis-stream">simple stream</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/DynamoDb/dynamodb-kinesis">sererless-patterns dynamodb-kinesis</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-kinesis/interfaces/createstreamcommandinput.html">CreateStreamCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudWatchLogs/SubscriptionFilter.md">CloudWatchLogs SubscriptionFilter</a></li>
<li><a href="../DynamoDB/KinesisStreamingDestination.md">DynamoDB KinesisStreamingDestination</a></li>
<li><a href="../Lambda/EventSourceMapping.md">Lambda EventSourceMapping</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Stream
" style="position: relative;">gc l -t Stream
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Kinesis::Stream from aws                                                           │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-stream                                                                      │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   EncryptionType: NONE                                                               │
│   EnhancedMonitoring:                                                                │
│     - ShardLevelMetrics: []                                                          │
│   HasMoreShards: false                                                               │
│   RetentionPeriodHours: 24                                                           │
│   Shards:                                                                            │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 85070591730234615865843651857942052863                        │
│         StartingHashKey: 0                                                           │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298437890079740292708241643927912316282112080… │
│       ShardId: shardId-000000000000                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 170141183460469231731687303715884105727                       │
│         StartingHashKey: 85070591730234615865843651857942052864                      │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438113087192278014473059285095042765727140… │
│       ShardId: shardId-000000000001                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 255211775190703847597530955573826158591                       │
│         StartingHashKey: 170141183460469231731687303715884105728                     │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438336094644263320704474642277769249342200… │
│       ShardId: shardId-000000000002                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 340282366920938463463374607431768211455                       │
│         StartingHashKey: 255211775190703847597530955573826158592                     │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438559102096248626935889999460495732957260… │
│       ShardId: shardId-000000000003                                                  │
│   StreamARN: arn:aws:kinesis:us-east-1:840541460064:stream/my-stream                 │
│   StreamCreationTimestamp: 2022-07-12T20:51:56.000Z                                  │
│   StreamModeDetails:                                                                 │
│     StreamMode: ON_DEMAND                                                            │
│   StreamName: my-stream                                                              │
│   StreamStatus: ACTIVE                                                               │
│   Tags:                                                                              │
│     - Key: gc-created-by-provider                                                    │
│       Value: aws                                                                     │
│     - Key: gc-managed-by                                                             │
│       Value: grucloud                                                                │
│     - Key: gc-project-name                                                           │
│       Value: kinesis-stream                                                          │
│     - Key: gc-stage                                                                  │
│       Value: dev                                                                     │
│     - Key: Name                                                                      │
│       Value: my-stream                                                               │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────┬───────────────────────────────────────────────────────────────────┤
│ Kinesis::Stream │ my-stream                                                         │
└─────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Stream&quot; executed in 5s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Kinesis::Stream from aws                                                           │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-stream                                                                      │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   EncryptionType: NONE                                                               │
│   EnhancedMonitoring:                                                                │
│     - ShardLevelMetrics: []                                                          │
│   HasMoreShards: false                                                               │
│   RetentionPeriodHours: 24                                                           │
│   Shards:                                                                            │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 85070591730234615865843651857942052863                        │
│         StartingHashKey: 0                                                           │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298437890079740292708241643927912316282112080… │
│       ShardId: shardId-000000000000                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 170141183460469231731687303715884105727                       │
│         StartingHashKey: 85070591730234615865843651857942052864                      │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438113087192278014473059285095042765727140… │
│       ShardId: shardId-000000000001                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 255211775190703847597530955573826158591                       │
│         StartingHashKey: 170141183460469231731687303715884105728                     │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438336094644263320704474642277769249342200… │
│       ShardId: shardId-000000000002                                                  │
│     -                                                                                │
│       HashKeyRange:                                                                  │
│         EndingHashKey: 340282366920938463463374607431768211455                       │
│         StartingHashKey: 255211775190703847597530955573826158592                     │
│       SequenceNumberRange:                                                           │
│         StartingSequenceNumber: 496313298438559102096248626935889999460495732957260… │
│       ShardId: shardId-000000000003                                                  │
│   StreamARN: arn:aws:kinesis:us-east-1:840541460064:stream/my-stream                 │
│   StreamCreationTimestamp: 2022-07-12T20:51:56.000Z                                  │
│   StreamModeDetails:                                                                 │
│     StreamMode: ON_DEMAND                                                            │
│   StreamName: my-stream                                                              │
│   StreamStatus: ACTIVE                                                               │
│   Tags:                                                                              │
│     - Key: gc-created-by-provider                                                    │
│       Value: aws                                                                     │
│     - Key: gc-managed-by                                                             │
│       Value: grucloud                                                                │
│     - Key: gc-project-name                                                           │
│       Value: kinesis-stream                                                          │
│     - Key: gc-stage                                                                  │
│       Value: dev                                                                     │
│     - Key: Name                                                                      │
│       Value: my-stream                                                               │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────┬───────────────────────────────────────────────────────────────────┤
│ Kinesis::Stream │ my-stream                                                         │
└─────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Stream" executed in 5s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
