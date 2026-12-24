// docs/Providers/AWS/resources/DynamoDB/KinesisStreamingDestination.md
var frontmatter = {
	"id": "DynamoDBKinesisStreamingDestination",
	"title": "DynamoDB Kinesis Streaming Destination"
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
var contentHtml = `<h1 id="dynamo-db-kinesis-streaming-destination">DynamoDB Kinesis Streaming Destination</h1>
<p>Associate a DynamoDB Table to a Kinesis Stream.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;KinesisStreamingDestination&quot;,
    group: &quot;DynamoDB&quot;,
    dependencies: ({}) => ({
      table: &quot;sam-app-DynamoDBTable-1WVU6LKKNMND3&quot;,
      kinesisStream: &quot;sam-app-KinesisStream-i22fijDM7MAY&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"KinesisStreamingDestination"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DynamoDB"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">table</span>: <span class="hljs-string">"sam-app-DynamoDBTable-1WVU6LKKNMND3"</span>,
      <span class="hljs-attr">kinesisStream</span>: <span class="hljs-string">"sam-app-KinesisStream-i22fijDM7MAY"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-dynamodb/interfaces/enablekinesisstreamingdestinationcommandinput.html">EnableKinesisStreamingDestinationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Table.md">DynamoDB Table</a></li>
<li><a href="../Kinesis/Stream.md">Kinesis Stream</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/">serverless-patterns dynamodb-kinesis</a></li>
</ul>
<h2 id="list">List</h2>
<p>The tables can be filtered with the <em>KinesisStreamingDestination</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t DynamoDB::KinesisStreamingDestination
" style="position: relative;">gc l -t DynamoDB::KinesisStreamingDestination
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 DynamoDB::KinesisStreamingDestination from aws                                             │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: table-kinesis-stream::sam-app-DynamoDBTable-1WVU6LKKNMND3::arn:aws:kinesis:us-east-1:… │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationStatus: ACTIVE                                                                  │
│   StreamArn: arn:aws:kinesis:us-east-1:840541460064:stream/sam-app-KinesisStream-i22fijDM7M… │
│   TableName: sam-app-DynamoDBTable-1WVU6LKKNMND3                                             │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────────────────┬─────────────────────────────────────────────────────┤
│ DynamoDB::KinesisStreamingDestination │ table-kinesis-stream::sam-app-DynamoDBTable-1WVU6L… │
└───────────────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t DynamoDB::KinesisStreamingDestination&quot; executed in 5s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 DynamoDB::KinesisStreamingDestination from aws                                             │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: table-kinesis-stream::sam-app-DynamoDBTable-1WVU6LKKNMND3::arn:aws:kinesis:us-east-1:… │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationStatus: ACTIVE                                                                  │
│   StreamArn: arn:aws:kinesis:us-east-1:840541460064:stream/sam-app-KinesisStream-i22fijDM7M… │
│   TableName: sam-app-DynamoDBTable-1WVU6LKKNMND3                                             │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────────────────┬─────────────────────────────────────────────────────┤
│ DynamoDB::KinesisStreamingDestination │ table-kinesis-stream::sam-app-DynamoDBTable-1WVU6L… │
└───────────────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t DynamoDB::KinesisStreamingDestination" executed in 5s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
