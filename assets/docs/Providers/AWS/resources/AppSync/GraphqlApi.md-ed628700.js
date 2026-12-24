// docs/Providers/AWS/resources/AppSync/GraphqlApi.md
var frontmatter = {
	"id": "GraphqlApi",
	"title": "GraphqlApi"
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
var contentHtml = `<h1 id="graphql-api">GraphqlApi</h1>
<p>Manages an <a href="https://console.aws.amazon.com/appsync/home?#/apis">AppSync GraphqlApi</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GraphqlApi&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      name: &quot;cdk-notes-appsync-api&quot;,
      authenticationType: &quot;API_KEY&quot;,
      xrayEnabled: true,
      apiKeys: [
        {
          description: &quot;Graphql Api Keys&quot;,
        },
      ],
      schemaFile: &quot;cdk-notes-appsync-api.graphql&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GraphqlApi"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">authenticationType</span>: <span class="hljs-string">"API_KEY"</span>,
      <span class="hljs-attr">xrayEnabled</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">apiKeys</span>: [
        {
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Graphql Api Keys"</span>,
        },
      ],
      <span class="hljs-attr">schemaFile</span>: <span class="hljs-string">"cdk-notes-appsync-api.graphql"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appsync/interfaces/creategraphqlapicommandinput.html">create properties</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Resolver.md">Resolver</a></li>
<li><a href="./DataSource.md">Data Source</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch MetricAlarm</a></li>
<li><a href="../WAFv2/WebACLAssociation.md">WAFv2 WebACLAssociation</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql">Simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-eventbridge">serverless-patterns appsync-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-sqs">serverless-patterns appsync-sqs</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-lambda-appsync">serverless-patterns cdk-lambda-appsync</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/WAFv2/wafv2-graphql">wafv2-graphql</a></li>
</ul>
<h2 id="list">List</h2>
<p>The grpahql api can be filtered with the <em>GraphqlApi</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t GraphqlApi
" style="position: relative;">gc l -t GraphqlApi
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppSync::GraphqlApi from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: cdk-notes-appsync-api                                                       │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   name: cdk-notes-appsync-api                                                     │
│   apiId: memv4evddfe6lotdew4gewoyzm                                               │
│   authenticationType: API_KEY                                                     │
│   arn: arn:aws:appsync:eu-west-2:840541460064:apis/memv4evddfe6lotdew4gewoyzm     │
│   uris:                                                                           │
│     REALTIME: wss://f3zefikzkfgx3n3tzaj7wcr2aq.appsync-realtime-api.eu-west-2.am… │
│     GRAPHQL: https://f3zefikzkfgx3n3tzaj7wcr2aq.appsync-api.eu-west-2.amazonaws.… │
│   tags:                                                                           │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: aws-appsync-graphql                                          │
│     gc-data-source-lambdaDatasource: lambdaDatasource                             │
│     gc-stage: dev                                                                 │
│     gc-created-by-provider: aws                                                   │
│     Name: cdk-notes-appsync-api                                                   │
│   xrayEnabled: true                                                               │
│   wafWebAclArn: null                                                              │
│   schema: schema {                                                                │
│   query: Query                                                                    │
│   mutation: Mutation                                                              │
│   subscription: Subscription                                                      │
│ }                                                                                 │
│                                                                                   │
│ type Mutation {                                                                   │
│   createNote(note: NoteInput!): Note                                              │
│   deleteNote(noteId: String!): String                                             │
│   updateNote(note: UpdateNoteInput!): Note                                        │
│ }                                                                                 │
│                                                                                   │
│ type Note {                                                                       │
│   completed: Boolean!                                                             │
│   id: ID!                                                                         │
│   name: String!                                                                   │
│   title: String                                                                   │
│ }                                                                                 │
│                                                                                   │
│ type Query {                                                                      │
│   getNoteById(noteId: String!): Note                                              │
│   listNotes: [Note]                                                               │
│ }                                                                                 │
│                                                                                   │
│ type Subscription {                                                               │
│   onCreateNote: Note @aws_subscribe(mutations : [&quot;createNote&quot;])                   │
│   onDeleteNote: String @aws_subscribe(mutations : [&quot;deleteNote&quot;])                 │
│   onUpdateNote: Note @aws_subscribe(mutations : [&quot;updateNote&quot;])                   │
│ }                                                                                 │
│                                                                                   │
│ input NoteInput {                                                                 │
│   completed: Boolean!                                                             │
│   id: ID!                                                                         │
│   name: String!                                                                   │
│ }                                                                                 │
│                                                                                   │
│ input UpdateNoteInput {                                                           │
│   completed: Boolean                                                              │
│   id: ID!                                                                         │
│   name: String                                                                    │
│ }                                                                                 │
│                                                                                   │
│   apiKeys:                                                                        │
│     - id: da2-xohuctlwfnhsxeu5gesxqkfl7e                                          │
│       description: Graphql Api Keys                                               │
│       expires: 1635004800                                                         │
│       deletes: 1640188800                                                         │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ AppSync::GraphqlApi │ cdk-notes-appsync-api                                      │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t GraphqlApi&quot; executed in 5s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppSync::GraphqlApi from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: cdk-notes-appsync-api                                                       │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   name: cdk-notes-appsync-api                                                     │
│   apiId: memv4evddfe6lotdew4gewoyzm                                               │
│   authenticationType: API_KEY                                                     │
│   arn: arn:aws:appsync:eu-west-2:840541460064:apis/memv4evddfe6lotdew4gewoyzm     │
│   uris:                                                                           │
│     REALTIME: wss://f3zefikzkfgx3n3tzaj7wcr2aq.appsync-realtime-api.eu-west-2.am… │
│     GRAPHQL: https://f3zefikzkfgx3n3tzaj7wcr2aq.appsync-api.eu-west-2.amazonaws.… │
│   tags:                                                                           │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: aws-appsync-graphql                                          │
│     gc-data-source-lambdaDatasource: lambdaDatasource                             │
│     gc-stage: dev                                                                 │
│     gc-created-by-provider: aws                                                   │
│     Name: cdk-notes-appsync-api                                                   │
│   xrayEnabled: true                                                               │
│   wafWebAclArn: null                                                              │
│   schema: schema {                                                                │
│   query: Query                                                                    │
│   mutation: Mutation                                                              │
│   subscription: Subscription                                                      │
│ }                                                                                 │
│                                                                                   │
│ type Mutation {                                                                   │
│   createNote(note: NoteInput!): Note                                              │
│   deleteNote(noteId: String!): String                                             │
│   updateNote(note: UpdateNoteInput!): Note                                        │
│ }                                                                                 │
│                                                                                   │
│ type Note {                                                                       │
│   completed: Boolean!                                                             │
│   id: ID!                                                                         │
│   name: String!                                                                   │
│   title: String                                                                   │
│ }                                                                                 │
│                                                                                   │
│ type Query {                                                                      │
│   getNoteById(noteId: String!): Note                                              │
│   listNotes: [Note]                                                               │
│ }                                                                                 │
│                                                                                   │
│ type Subscription {                                                               │
│   onCreateNote: Note @aws_subscribe(mutations : ["createNote"])                   │
│   onDeleteNote: String @aws_subscribe(mutations : ["deleteNote"])                 │
│   onUpdateNote: Note @aws_subscribe(mutations : ["updateNote"])                   │
│ }                                                                                 │
│                                                                                   │
│ input NoteInput {                                                                 │
│   completed: Boolean!                                                             │
│   id: ID!                                                                         │
│   name: String!                                                                   │
│ }                                                                                 │
│                                                                                   │
│ input UpdateNoteInput {                                                           │
│   completed: Boolean                                                              │
│   id: ID!                                                                         │
│   name: String                                                                    │
│ }                                                                                 │
│                                                                                   │
│   apiKeys:                                                                        │
│     - id: da2-xohuctlwfnhsxeu5gesxqkfl7e                                          │
│       description: Graphql Api Keys                                               │
│       expires: 1635004800                                                         │
│       deletes: 1640188800                                                         │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ AppSync::GraphqlApi │ cdk-notes-appsync-api                                      │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t GraphqlApi" executed in 5s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
