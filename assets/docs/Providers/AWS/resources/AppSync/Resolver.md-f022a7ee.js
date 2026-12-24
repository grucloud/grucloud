// docs/Providers/AWS/resources/AppSync/Resolver.md
var frontmatter = {
	"id": "Resolver",
	"title": "Resolver"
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
var contentHtml = `<h1 id="resolver">Resolver</h1>
<p>Manages an <a href="https://console.aws.amazon.com/appsync/home?#/apis">AppSync Resolver</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Resolver&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      typeName: &quot;Mutation&quot;,
      fieldName: &quot;createNote&quot;,
      kind: &quot;UNIT&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      dataSource: &quot;lambdaDatasource&quot;,
    }),
  },
  {
    type: &quot;Resolver&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      typeName: &quot;Mutation&quot;,
      fieldName: &quot;deleteNote&quot;,
      kind: &quot;UNIT&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      dataSource: &quot;lambdaDatasource&quot;,
    }),
  },
  {
    type: &quot;Resolver&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      typeName: &quot;Mutation&quot;,
      fieldName: &quot;updateNote&quot;,
      kind: &quot;UNIT&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      dataSource: &quot;lambdaDatasource&quot;,
    }),
  },
  {
    type: &quot;Resolver&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      typeName: &quot;Query&quot;,
      fieldName: &quot;getNoteById&quot;,
      kind: &quot;UNIT&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      dataSource: &quot;lambdaDatasource&quot;,
    }),
  },
  {
    type: &quot;Resolver&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      typeName: &quot;Query&quot;,
      fieldName: &quot;listNotes&quot;,
      kind: &quot;UNIT&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      dataSource: &quot;lambdaDatasource&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Resolver"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">typeName</span>: <span class="hljs-string">"Mutation"</span>,
      <span class="hljs-attr">fieldName</span>: <span class="hljs-string">"createNote"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"UNIT"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">dataSource</span>: <span class="hljs-string">"lambdaDatasource"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Resolver"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">typeName</span>: <span class="hljs-string">"Mutation"</span>,
      <span class="hljs-attr">fieldName</span>: <span class="hljs-string">"deleteNote"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"UNIT"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">dataSource</span>: <span class="hljs-string">"lambdaDatasource"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Resolver"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">typeName</span>: <span class="hljs-string">"Mutation"</span>,
      <span class="hljs-attr">fieldName</span>: <span class="hljs-string">"updateNote"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"UNIT"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">dataSource</span>: <span class="hljs-string">"lambdaDatasource"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Resolver"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">typeName</span>: <span class="hljs-string">"Query"</span>,
      <span class="hljs-attr">fieldName</span>: <span class="hljs-string">"getNoteById"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"UNIT"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">dataSource</span>: <span class="hljs-string">"lambdaDatasource"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Resolver"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">typeName</span>: <span class="hljs-string">"Query"</span>,
      <span class="hljs-attr">fieldName</span>: <span class="hljs-string">"listNotes"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"UNIT"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">dataSource</span>: <span class="hljs-string">"lambdaDatasource"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appsync/interfaces/createresolvercommandinput.html">create properties</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./GraphqlApi.md">GraphqlApi</a></li>
<li><a href="./DataSource.md">DataSource</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql">Simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-eventbridge">serverless-patterns appsync-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-sqs">serverless-patterns appsync-sqs</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-lambda-appsync">serverless-patterns cdk-lambda-appsync</a></li>
</ul>
<h2 id="list">List</h2>
<p>The resolvers can be filtered with the <em>Resolver</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Resolver
" style="position: relative;">gc l -t Resolver
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌───────────────────────────────────────────────────────────────────────────┐
│ 5 AppSync::Resolver from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: Mutation-createMyModelType                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   typeName: Mutation                                                      │
│   fieldName: createMyModelType                                            │
│   dataSourceName: MyModelTypeTable                                        │
│   resolverArn: arn:aws:appsync:eu-west-2:840541460064:apis/7xsgpgf4hjef7… │
│   requestMappingTemplate: {                                               │
│   &quot;version&quot;: &quot;2017-02-28&quot;,                                                │
│   &quot;operation&quot;: &quot;PutItem&quot;,                                                 │
│   &quot;key&quot;: {                                                                │
│     &quot;id&quot;: \$util.dynamodb.toDynamoDBJson(\$util.autoId()),                  │
│   },                                                                      │
│   &quot;attributeValues&quot;: \$util.dynamodb.toMapValuesJson(\$ctx.args.input),     │
│   &quot;condition&quot;: {                                                          │
│     &quot;expression&quot;: &quot;attribute_not_exists(#id)&quot;,                            │
│     &quot;expressionNames&quot;: {                                                  │
│       &quot;#id&quot;: &quot;id&quot;,                                                        │
│     },                                                                    │
│   },                                                                      │
│ }                                                                         │
│   responseMappingTemplate: \$util.toJson(\$context.result)                  │
│   kind: UNIT                                                              │
│   apiId: 7xsgpgf4hjef7f5higuiifiapm                                       │
│   tags:                                                                   │
│     gc-api-key-da2-obteoqfenja6dnmmfiuhb223dq: da2-wbuvlxl5cfapbifytstbz… │
│     gc-project-name: aws-appsync-graphql                                  │
│     gc-api-key-da2-5dhrxdmt75f5naje6soej3dkja: da2-kyhuzrhyvbcadm6geay6g… │
│     gc-managed-by: grucloud                                               │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     gc-data-source-MyModelTypeTable: MyModelTypeTable                     │
│     Name: My AppSync App                                                  │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: Mutation-deleteMyModelType                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   typeName: Mutation                                                      │
│   fieldName: deleteMyModelType                                            │
│   dataSourceName: MyModelTypeTable                                        │
│   resolverArn: arn:aws:appsync:eu-west-2:840541460064:apis/7xsgpgf4hjef7… │
│   requestMappingTemplate: {                                               │
│   &quot;version&quot;: &quot;2017-02-28&quot;,                                                │
│   &quot;operation&quot;: &quot;DeleteItem&quot;,                                              │
│   &quot;key&quot;: {                                                                │
│     &quot;id&quot;: \$util.dynamodb.toDynamoDBJson(\$ctx.args.input.id),              │
│   },                                                                      │
│ }                                                                         │
│   responseMappingTemplate: \$util.toJson(\$context.result)                  │
│   kind: UNIT                                                              │
│   apiId: 7xsgpgf4hjef7f5higuiifiapm                                       │
│   tags:                                                                   │
│     gc-api-key-da2-obteoqfenja6dnmmfiuhb223dq: da2-wbuvlxl5cfapbifytstbz… │
│     gc-project-name: aws-appsync-graphql                                  │
│     gc-api-key-da2-5dhrxdmt75f5naje6soej3dkja: da2-kyhuzrhyvbcadm6geay6g… │
│     gc-managed-by: grucloud                                               │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     gc-data-source-MyModelTypeTable: MyModelTypeTable                     │
│     Name: My AppSync App                                                  │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌───────────────────────────────────────────────────────────────────────────┐
│ 5 AppSync::Resolver from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: Mutation-createMyModelType                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   typeName: Mutation                                                      │
│   fieldName: createMyModelType                                            │
│   dataSourceName: MyModelTypeTable                                        │
│   resolverArn: arn:aws:appsync:eu-west-2:840541460064:apis/7xsgpgf4hjef7… │
│   requestMappingTemplate: {                                               │
│   "version": "2017-02-28",                                                │
│   "operation": "PutItem",                                                 │
│   "key": {                                                                │
│     "id": \$util.dynamodb.toDynamoDBJson(\$util.autoId()),                  │
│   },                                                                      │
│   "attributeValues": \$util.dynamodb.toMapValuesJson(\$ctx.args.input),     │
│   "condition": {                                                          │
│     "expression": "attribute_not_exists(#id)",                            │
│     "expressionNames": {                                                  │
│       "#id": "id",                                                        │
│     },                                                                    │
│   },                                                                      │
│ }                                                                         │
│   responseMappingTemplate: \$util.toJson(\$context.result)                  │
│   kind: UNIT                                                              │
│   apiId: 7xsgpgf4hjef7f5higuiifiapm                                       │
│   tags:                                                                   │
│     gc-api-key-da2-obteoqfenja6dnmmfiuhb223dq: da2-wbuvlxl5cfapbifytstbz… │
│     gc-project-name: aws-appsync-graphql                                  │
│     gc-api-key-da2-5dhrxdmt75f5naje6soej3dkja: da2-kyhuzrhyvbcadm6geay6g… │
│     gc-managed-by: grucloud                                               │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     gc-data-source-MyModelTypeTable: MyModelTypeTable                     │
│     Name: My AppSync App                                                  │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: Mutation-deleteMyModelType                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   typeName: Mutation                                                      │
│   fieldName: deleteMyModelType                                            │
│   dataSourceName: MyModelTypeTable                                        │
│   resolverArn: arn:aws:appsync:eu-west-2:840541460064:apis/7xsgpgf4hjef7… │
│   requestMappingTemplate: {                                               │
│   "version": "2017-02-28",                                                │
│   "operation": "DeleteItem",                                              │
│   "key": {                                                                │
│     "id": \$util.dynamodb.toDynamoDBJson(\$ctx.args.input.id),              │
│   },                                                                      │
│ }                                                                         │
│   responseMappingTemplate: \$util.toJson(\$context.result)                  │
│   kind: UNIT                                                              │
│   apiId: 7xsgpgf4hjef7f5higuiifiapm                                       │
│   tags:                                                                   │
│     gc-api-key-da2-obteoqfenja6dnmmfiuhb223dq: da2-wbuvlxl5cfapbifytstbz… │
│     gc-project-name: aws-appsync-graphql                                  │
│     gc-api-key-da2-5dhrxdmt75f5naje6soej3dkja: da2-kyhuzrhyvbcadm6geay6g… │
│     gc-managed-by: grucloud                                               │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     gc-data-source-MyModelTypeTable: MyModelTypeTable                     │
│     Name: My AppSync App                                                  │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
