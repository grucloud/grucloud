// docs/Providers/AWS/resources/AppSync/DataSource.md
var frontmatter = {
	"id": "DataSource",
	"title": "DataSource"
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
var contentHtml = `<h1 id="data-source">DataSource</h1>
<p>Manages an <a href="https://console.aws.amazon.com/appsync/home?#/apis">AppSync DataSource</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DataSource&quot;,
    group: &quot;AppSync&quot;,
    properties: ({}) => ({
      name: &quot;lambdaDatasource&quot;,
      type: &quot;AWS_LAMBDA&quot;,
    }),
    dependencies: () => ({
      graphqlApi: &quot;cdk-notes-appsync-api&quot;,
      serviceRole:
        &quot;AppsyncCdkAppStack-ApilambdaDatasourceServiceRole2-1BX1MTO4H3KAG&quot;,
      lambdaFunction: &quot;lambda-fns&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DataSource"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppSync"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"lambdaDatasource"</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">"AWS_LAMBDA"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">graphqlApi</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
      <span class="hljs-attr">serviceRole</span>:
        <span class="hljs-string">"AppsyncCdkAppStack-ApilambdaDatasourceServiceRole2-1BX1MTO4H3KAG"</span>,
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"lambda-fns"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appsync/interfaces/createdatasourcecommandinput.html">CreateDataSourceCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./GraphqlApi.md">GraphqlApi</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql">Simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-eventbridge">serverless-patterns appsync-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-sqs">serverless-patterns appsync-sqs</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-lambda-appsync">serverless-patterns cdk-lambda-appsync</a></li>
</ul>
<h2 id="list">List</h2>
<p>The DataSources can be filtered with the <em>DataSource</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t DataSource
" style="position: relative;">gc l -t DataSource
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppSync::DataSource from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: lambdaDatasource                                                            │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   dataSourceArn: arn:aws:appsync:eu-west-2:840541460064:apis/2lufvsvnrrhajlz2suw… │
│   name: lambdaDatasource                                                          │
│   description: null                                                               │
│   type: AWS_LAMBDA                                                                │
│   serviceRoleArn: arn:aws:iam::840541460064:role/AppsyncCdkAppStack-ApilambdaDat… │
│   lambdaConfig:                                                                   │
│     lambdaFunctionArn: arn:aws:lambda:eu-west-2:840541460064:function:lambda-fns  │
│   apiId: 2lufvsvnrrhajlz2suwx4nt6vy                                               │
│   tags:                                                                           │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: aws-appsync-graphql                                          │
│     gc-stage: dev                                                                 │
│     gc-created-by-provider: aws                                                   │
│     Name: cdk-notes-appsync-api                                                   │
│     name: lambdaDatasource                                                        │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ AppSync::DataSource │ lambdaDatasource                                           │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t DataSource&quot; executed in 13s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 AppSync::DataSource from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: lambdaDatasource                                                            │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   dataSourceArn: arn:aws:appsync:eu-west-2:840541460064:apis/2lufvsvnrrhajlz2suw… │
│   name: lambdaDatasource                                                          │
│   description: null                                                               │
│   type: AWS_LAMBDA                                                                │
│   serviceRoleArn: arn:aws:iam::840541460064:role/AppsyncCdkAppStack-ApilambdaDat… │
│   lambdaConfig:                                                                   │
│     lambdaFunctionArn: arn:aws:lambda:eu-west-2:840541460064:function:lambda-fns  │
│   apiId: 2lufvsvnrrhajlz2suwx4nt6vy                                               │
│   tags:                                                                           │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: aws-appsync-graphql                                          │
│     gc-stage: dev                                                                 │
│     gc-created-by-provider: aws                                                   │
│     Name: cdk-notes-appsync-api                                                   │
│     name: lambdaDatasource                                                        │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ AppSync::DataSource │ lambdaDatasource                                           │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t DataSource" executed in 13s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
