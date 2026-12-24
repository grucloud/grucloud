// docs/Providers/AWS/resources/APIGateway/UsagePlan.md
var frontmatter = {
	"id": "UsagePlan",
	"title": "Usage Plan"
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
var contentHtml = `<h1 id="usage-plan">Usage Plan</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Usage Plan</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UsagePlan&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({ getId }) => ({
      apiStages: [
        {
          apiId: \`\${getId({
            type: &quot;RestApi&quot;,
            group: &quot;APIGateway&quot;,
            name: &quot;APIGW DynamoDB Serverless Pattern Demo&quot;,
          })}\`,
          stage: &quot;v1&quot;,
        },
      ],
      name: &quot;apigw-dynamodb-terraform-usage-plan&quot;,
      quota: {
        limit: 1000,
        offset: 0,
        period: &quot;MONTH&quot;,
      },
      throttle: {
        burstLimit: 20,
        rateLimit: 100,
      },
    }),
    dependencies: ({}) => ({
      stages: [&quot;APIGW DynamoDB Serverless Pattern Demo::v1&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UsagePlan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-attr">apiStages</span>: [
        {
          <span class="hljs-attr">apiId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"RestApi"</span>,
            group: <span class="hljs-string">"APIGateway"</span>,
            name: <span class="hljs-string">"APIGW DynamoDB Serverless Pattern Demo"</span>,
          })}</span>\`</span>,
          <span class="hljs-attr">stage</span>: <span class="hljs-string">"v1"</span>,
        },
      ],
      <span class="hljs-attr">name</span>: <span class="hljs-string">"apigw-dynamodb-terraform-usage-plan"</span>,
      <span class="hljs-attr">quota</span>: {
        <span class="hljs-attr">limit</span>: <span class="hljs-number">1000</span>,
        <span class="hljs-attr">offset</span>: <span class="hljs-number">0</span>,
        <span class="hljs-attr">period</span>: <span class="hljs-string">"MONTH"</span>,
      },
      <span class="hljs-attr">throttle</span>: {
        <span class="hljs-attr">burstLimit</span>: <span class="hljs-number">20</span>,
        <span class="hljs-attr">rateLimit</span>: <span class="hljs-number">100</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">stages</span>: [<span class="hljs-string">"APIGW DynamoDB Serverless Pattern Demo::v1"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createusageplancommandinput.html">CreateUsagePlanCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./RestApi.md">RestApi</a></li>
<li><a href="./Stage.md">Stage</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-dynamodb-terraform">apigw-rest-api-dynamodb</a></li>
</ul>
<h2 id="list">List</h2>
<p>The usage plans can be filtered with the <em>APIGateway::UsagePlan</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t APIGateway::UsagePlan
" style="position: relative;">gc l -t APIGateway::UsagePlan
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::UsagePlan from aws                                                  │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: apigw-dynamodb-terraform-usage-plan                                         │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   apiStages:                                                                      │
│     - apiId: 3wnu55wdxi                                                           │
│       stage: v1                                                                   │
│   id: muuntv                                                                      │
│   name: apigw-dynamodb-terraform-usage-plan                                       │
│   quota:                                                                          │
│     limit: 1000                                                                   │
│     offset: 0                                                                     │
│     period: MONTH                                                                 │
│   tags:                                                                           │
│     Name: apigw-dynamodb-terraform-usage-plan                                     │
│     gc-created-by-provider: aws                                                   │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: apigw-dynamodb-terraform                                     │
│     gc-stage: dev                                                                 │
│   throttle:                                                                       │
│     burstLimit: 20                                                                │
│     rateLimit: 100                                                                │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────┬──────────────────────────────────────────────────────────┤
│ APIGateway::UsagePlan │ apigw-dynamodb-terraform-usage-plan                      │
└───────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t UsagePlan&quot; executed in 4s, 115 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::UsagePlan from aws                                                  │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: apigw-dynamodb-terraform-usage-plan                                         │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   apiStages:                                                                      │
│     - apiId: 3wnu55wdxi                                                           │
│       stage: v1                                                                   │
│   id: muuntv                                                                      │
│   name: apigw-dynamodb-terraform-usage-plan                                       │
│   quota:                                                                          │
│     limit: 1000                                                                   │
│     offset: 0                                                                     │
│     period: MONTH                                                                 │
│   tags:                                                                           │
│     Name: apigw-dynamodb-terraform-usage-plan                                     │
│     gc-created-by-provider: aws                                                   │
│     gc-managed-by: grucloud                                                       │
│     gc-project-name: apigw-dynamodb-terraform                                     │
│     gc-stage: dev                                                                 │
│   throttle:                                                                       │
│     burstLimit: 20                                                                │
│     rateLimit: 100                                                                │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────┬──────────────────────────────────────────────────────────┤
│ APIGateway::UsagePlan │ apigw-dynamodb-terraform-usage-plan                      │
└───────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t UsagePlan" executed in 4s, 115 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
