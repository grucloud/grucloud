// docs/Providers/AWS/resources/DynamoDB/Table.md
var frontmatter = {
	"id": "Table",
	"title": "Table"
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
var contentHtml = `<h1 id="table">Table</h1>
<p>Manages an <a href="https://console.aws.amazon.com/dynamodbv2/home?#tables">DynamoDB Table</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Table&quot;,
    group: &quot;DynamoDB&quot;,
    properties: ({}) => ({
      TableName: &quot;myTable&quot;
      AttributeDefinitions: [
        {
          AttributeName: &quot;Id&quot;,
          AttributeType: &quot;S&quot;,
        },
      ],
      KeySchema: [
        {
          AttributeName: &quot;Id&quot;,
          KeyType: &quot;HASH&quot;,
        },
      ],
      ProvisionedThroughput: {
        ReadCapacityUnits: 5,
        WriteCapacityUnits: 5,
      },
      Tags: [
        {
          Key: &quot;TOTOKEY&quot;,
          Value: &quot;TOTO&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Table"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DynamoDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">TableName</span>: <span class="hljs-string">"myTable"</span>
      <span class="hljs-title class_">AttributeDefinitions</span>: [
        {
          <span class="hljs-title class_">AttributeName</span>: <span class="hljs-string">"Id"</span>,
          <span class="hljs-title class_">AttributeType</span>: <span class="hljs-string">"S"</span>,
        },
      ],
      <span class="hljs-title class_">KeySchema</span>: [
        {
          <span class="hljs-title class_">AttributeName</span>: <span class="hljs-string">"Id"</span>,
          <span class="hljs-title class_">KeyType</span>: <span class="hljs-string">"HASH"</span>,
        },
      ],
      <span class="hljs-title class_">ProvisionedThroughput</span>: {
        <span class="hljs-title class_">ReadCapacityUnits</span>: <span class="hljs-number">5</span>,
        <span class="hljs-title class_">WriteCapacityUnits</span>: <span class="hljs-number">5</span>,
      },
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"TOTOKEY"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"TOTO"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-dynamodb/interfaces/createtablecommandinput.html">CreateTableCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ApplicationAutoScaling/Target.md">ApplicationAutoScaling Target</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/DynamoDb/table">Simple table</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql">appsync graphql</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-dynamodb">serverless-patterns/lambda-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-dynamodb">serverless-patterns/sfn-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/DynamoDb/dynamodb-kinesis">serverless-patterns/dynamodb-kinesis</a></li>
</ul>
<h2 id="list">List</h2>
<p>The tables can be filtered with the <em>Table</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Table
" style="position: relative;">gc l -t Table
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 DynamoDB::Table from aws                                              │
├─────────────────────────────────────────────────────────────────────────┤
│ name: myTable                                                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   AttributeDefinitions:                                                 │
│     - AttributeName: Id                                                 │
│       AttributeType: S                                                  │
│   TableName: myTable                                                    │
│   KeySchema:                                                            │
│     - AttributeName: Id                                                 │
│       KeyType: HASH                                                     │
│   TableStatus: ACTIVE                                                   │
│   CreationDateTime: 2022-03-03T20:19:23.219Z                            │
│   ProvisionedThroughput:                                                │
│     NumberOfDecreasesToday: 0                                           │
│     ReadCapacityUnits: 5                                                │
│     WriteCapacityUnits: 5                                               │
│   TableSizeBytes: 0                                                     │
│   ItemCount: 0                                                          │
│   TableArn: arn:aws:dynamodb:us-east-1:840541460064:table/myTable       │
│   TableId: b02d1674-b8de-4a0c-bc93-65b49348a6ff                         │
│   Tags:                                                                 │
│     - Key: gc-created-by-provider                                       │
│       Value: aws                                                        │
│     - Key: gc-managed-by                                                │
│       Value: grucloud                                                   │
│     - Key: gc-project-name                                              │
│       Value: example-grucloud-dynamodb-table                            │
│     - Key: gc-stage                                                     │
│       Value: dev                                                        │
│     - Key: Name                                                         │
│       Value: myTable                                                    │
│     - Key: TOTOKEY                                                      │
│       Value: TOTO                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├─────────────────┬──────────────────────────────────────────────────────┤
│ DynamoDB::Table │ myTable                                              │
└─────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Table&quot; executed in 3s, 95 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 DynamoDB::Table from aws                                              │
├─────────────────────────────────────────────────────────────────────────┤
│ name: myTable                                                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   AttributeDefinitions:                                                 │
│     - AttributeName: Id                                                 │
│       AttributeType: S                                                  │
│   TableName: myTable                                                    │
│   KeySchema:                                                            │
│     - AttributeName: Id                                                 │
│       KeyType: HASH                                                     │
│   TableStatus: ACTIVE                                                   │
│   CreationDateTime: 2022-03-03T20:19:23.219Z                            │
│   ProvisionedThroughput:                                                │
│     NumberOfDecreasesToday: 0                                           │
│     ReadCapacityUnits: 5                                                │
│     WriteCapacityUnits: 5                                               │
│   TableSizeBytes: 0                                                     │
│   ItemCount: 0                                                          │
│   TableArn: arn:aws:dynamodb:us-east-1:840541460064:table/myTable       │
│   TableId: b02d1674-b8de-4a0c-bc93-65b49348a6ff                         │
│   Tags:                                                                 │
│     - Key: gc-created-by-provider                                       │
│       Value: aws                                                        │
│     - Key: gc-managed-by                                                │
│       Value: grucloud                                                   │
│     - Key: gc-project-name                                              │
│       Value: example-grucloud-dynamodb-table                            │
│     - Key: gc-stage                                                     │
│       Value: dev                                                        │
│     - Key: Name                                                         │
│       Value: myTable                                                    │
│     - Key: TOTOKEY                                                      │
│       Value: TOTO                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├─────────────────┬──────────────────────────────────────────────────────┤
│ DynamoDB::Table │ myTable                                              │
└─────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Table" executed in 3s, 95 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
