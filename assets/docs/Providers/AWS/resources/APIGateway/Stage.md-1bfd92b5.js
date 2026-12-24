// docs/Providers/AWS/resources/APIGateway/Stage.md
var frontmatter = {
	"id": "Stage",
	"title": "Stage"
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
var contentHtml = `<h1 id="stage">Stage</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Stage</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Stage&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({}) => ({
      stageName: &quot;dev&quot;,
      description: &quot;dev&quot;,
      methodSettings: {
        &quot;*/*&quot;: {
          metricsEnabled: false,
          dataTraceEnabled: false,
          throttlingBurstLimit: 5000,
          throttlingRateLimit: 10000,
          cachingEnabled: false,
          cacheTtlInSeconds: 300,
          cacheDataEncrypted: false,
          requireAuthorizationForCacheControl: true,
          unauthorizedCacheControlHeaderStrategy:
            &quot;SUCCEED_WITH_RESPONSE_HEADER&quot;,
        },
      },
      cacheClusterEnabled: false,
      cacheClusterSize: &quot;0.5&quot;,
      tracingEnabled: false,
    }),
    dependencies: () => ({
      restApi: &quot;PetStore&quot;,
    }),
  },
  {
    type: &quot;Stage&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({}) => ({
      stageName: &quot;prod&quot;,
      description: &quot;prod&quot;,
      cacheClusterEnabled: false,
      tracingEnabled: false,
    }),
    dependencies: () => ({
      restApi: &quot;PetStore&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Stage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">stageName</span>: <span class="hljs-string">"dev"</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">"dev"</span>,
      <span class="hljs-attr">methodSettings</span>: {
        <span class="hljs-string">"*/*"</span>: {
          <span class="hljs-attr">metricsEnabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">dataTraceEnabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">throttlingBurstLimit</span>: <span class="hljs-number">5000</span>,
          <span class="hljs-attr">throttlingRateLimit</span>: <span class="hljs-number">10000</span>,
          <span class="hljs-attr">cachingEnabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">cacheTtlInSeconds</span>: <span class="hljs-number">300</span>,
          <span class="hljs-attr">cacheDataEncrypted</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">requireAuthorizationForCacheControl</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">unauthorizedCacheControlHeaderStrategy</span>:
            <span class="hljs-string">"SUCCEED_WITH_RESPONSE_HEADER"</span>,
        },
      },
      <span class="hljs-attr">cacheClusterEnabled</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-attr">cacheClusterSize</span>: <span class="hljs-string">"0.5"</span>,
      <span class="hljs-attr">tracingEnabled</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">restApi</span>: <span class="hljs-string">"PetStore"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Stage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">stageName</span>: <span class="hljs-string">"prod"</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">"prod"</span>,
      <span class="hljs-attr">cacheClusterEnabled</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-attr">tracingEnabled</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">restApi</span>: <span class="hljs-string">"PetStore"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createstagecommandinput.html">CreateStageCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./RestApi.md">RestAPI</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../WAFv2/WebACLAssociation.md">WAFv2 WebACLAssociation</a></li>
<li><a href="./UsagePlan.md">Usage Plan</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/restapi-lambda">RestAPI with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-dynamodb-terraform">serverless-patterns apigw-dynamodb-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-dynamodb">serverless-patterns rest-api-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-eventbridge-terraform">serverless-patterns apigw-rest-api-eventbridge-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-apigw">serverless-patterns sfn-apigw</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/WAFv2/wafv2-apigateway-rest">wafv2-apigateway-rest</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Stages can be filtered with the <em>APIGateway::Stage</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t APIGateway::Stage
" style="position: relative;">gc l -t APIGateway::Stage
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 APIGateway::Stage from aws                                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore::dev                                                                          │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   cacheClusterEnabled: false                                                                 │
│   cacheClusterSize: 0.5                                                                      │
│   cacheClusterStatus: NOT_AVAILABLE                                                          │
│   createdDate: 2022-08-05T11:22:12.000Z                                                      │
│   deploymentId: 7bvcv4                                                                       │
│   description: dev                                                                           │
│   lastUpdatedDate: 2022-08-05T11:22:13.000Z                                                  │
│   methodSettings:                                                                            │
│     */*:                                                                                     │
│       cacheDataEncrypted: false                                                              │
│       cacheTtlInSeconds: 300                                                                 │
│       cachingEnabled: false                                                                  │
│       dataTraceEnabled: false                                                                │
│       metricsEnabled: false                                                                  │
│       requireAuthorizationForCacheControl: true                                              │
│       throttlingBurstLimit: 5000                                                             │
│       throttlingRateLimit: 10000                                                             │
│       unauthorizedCacheControlHeaderStrategy: SUCCEED_WITH_RESPONSE_HEADER                   │
│   stageName: dev                                                                             │
│   tags:                                                                                      │
│     gc-created-by-provider: aws                                                              │
│     gc-managed-by: grucloud                                                                  │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                        │
│     gc-stage: dev                                                                            │
│     mykey: myvalue3                                                                          │
│   tracingEnabled: false                                                                      │
│   restApiId: q5yambpydj                                                                      │
│   restApiName: PetStore                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore::prod                                                                         │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   cacheClusterEnabled: false                                                                 │
│   cacheClusterStatus: NOT_AVAILABLE                                                          │
│   createdDate: 2022-08-05T11:22:12.000Z                                                      │
│   deploymentId: 7bvcv4                                                                       │
│   description: prod                                                                          │
│   lastUpdatedDate: 2022-08-05T11:22:13.000Z                                                  │
│   methodSettings:                                                                            │
│   stageName: prod                                                                            │
│   tags:                                                                                      │
│     gc-created-by-provider: aws                                                              │
│     gc-managed-by: grucloud                                                                  │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                        │
│     gc-stage: dev                                                                            │
│   tracingEnabled: false                                                                      │
│   restApiId: q5yambpydj                                                                      │
│   restApiName: PetStore                                                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────┬─────────────────────────────────────────────────────────────────────────┤
│ APIGateway::Stage │ PetStore::dev                                                           │
│                   │ PetStore::prod                                                          │
└───────────────────┴─────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t APIGateway::Stage&quot; executed in 8s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 APIGateway::Stage from aws                                                                 │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore::dev                                                                          │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   cacheClusterEnabled: false                                                                 │
│   cacheClusterSize: 0.5                                                                      │
│   cacheClusterStatus: NOT_AVAILABLE                                                          │
│   createdDate: 2022-08-05T11:22:12.000Z                                                      │
│   deploymentId: 7bvcv4                                                                       │
│   description: dev                                                                           │
│   lastUpdatedDate: 2022-08-05T11:22:13.000Z                                                  │
│   methodSettings:                                                                            │
│     */*:                                                                                     │
│       cacheDataEncrypted: false                                                              │
│       cacheTtlInSeconds: 300                                                                 │
│       cachingEnabled: false                                                                  │
│       dataTraceEnabled: false                                                                │
│       metricsEnabled: false                                                                  │
│       requireAuthorizationForCacheControl: true                                              │
│       throttlingBurstLimit: 5000                                                             │
│       throttlingRateLimit: 10000                                                             │
│       unauthorizedCacheControlHeaderStrategy: SUCCEED_WITH_RESPONSE_HEADER                   │
│   stageName: dev                                                                             │
│   tags:                                                                                      │
│     gc-created-by-provider: aws                                                              │
│     gc-managed-by: grucloud                                                                  │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                        │
│     gc-stage: dev                                                                            │
│     mykey: myvalue3                                                                          │
│   tracingEnabled: false                                                                      │
│   restApiId: q5yambpydj                                                                      │
│   restApiName: PetStore                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore::prod                                                                         │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   cacheClusterEnabled: false                                                                 │
│   cacheClusterStatus: NOT_AVAILABLE                                                          │
│   createdDate: 2022-08-05T11:22:12.000Z                                                      │
│   deploymentId: 7bvcv4                                                                       │
│   description: prod                                                                          │
│   lastUpdatedDate: 2022-08-05T11:22:13.000Z                                                  │
│   methodSettings:                                                                            │
│   stageName: prod                                                                            │
│   tags:                                                                                      │
│     gc-created-by-provider: aws                                                              │
│     gc-managed-by: grucloud                                                                  │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                        │
│     gc-stage: dev                                                                            │
│   tracingEnabled: false                                                                      │
│   restApiId: q5yambpydj                                                                      │
│   restApiName: PetStore                                                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────┬─────────────────────────────────────────────────────────────────────────┤
│ APIGateway::Stage │ PetStore::dev                                                           │
│                   │ PetStore::prod                                                          │
└───────────────────┴─────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t APIGateway::Stage" executed in 8s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
