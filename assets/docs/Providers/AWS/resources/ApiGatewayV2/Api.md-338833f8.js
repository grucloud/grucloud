// docs/Providers/AWS/resources/ApiGatewayV2/Api.md
var frontmatter = {
	"id": "Api",
	"title": "Api"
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
var contentHtml = `<h1 id="api">Api</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 API</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Api&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      Name:  &quot;my-api&quot;,
      ProtocolType: &quot;HTTP&quot;,
      ApiKeySelectionExpression: &quot;\$request.header.x-api-key&quot;,
      DisableExecuteApiEndpoint: false,
      RouteSelectionExpression: &quot;\$request.method \$request.path&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Api"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>:  <span class="hljs-string">"my-api"</span>,
      <span class="hljs-title class_">ProtocolType</span>: <span class="hljs-string">"HTTP"</span>,
      <span class="hljs-title class_">ApiKeySelectionExpression</span>: <span class="hljs-string">"\$request.header.x-api-key"</span>,
      <span class="hljs-title class_">DisableExecuteApiEndpoint</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">RouteSelectionExpression</span>: <span class="hljs-string">"\$request.method \$request.path"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createapicommandinput.html">CreateApiCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Authorizer.md">Authorizer</a></li>
<li><a href="./Deployment.md">Deployment</a></li>
<li><a href="./ApiMapping.md">ApiMapping</a></li>
<li><a href="./Stage.md">Stage</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">apigw-fargate-cdk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-http-api-eventbridge">apigw-http-api-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">apigw-vpclink-pvt-alb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-websocket-api-lambda">apigw-vpclink-pvt-alb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">cognito-httpapi</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Apis can be filtered with the <em>Api</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Api
" style="position: relative;">gc l -t ApiGatewayV2::Api
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Api from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-api                                                              │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ApiEndpoint: https://7a38wlw431.execute-api.eu-west-2.amazonaws.com     │
│   ApiId: 7a38wlw431                                                       │
│   ApiKeySelectionExpression: \$request.header.x-api-key                    │
│   CreatedDate: 2021-10-14T17:37:14.000Z                                   │
│   DisableExecuteApiEndpoint: false                                        │
│   Name: my-api                                                            │
│   ProtocolType: HTTP                                                      │
│   RouteSelectionExpression: \$request.method \$request.path                 │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda             │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: my-api                                                          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ ApiGatewayV2::Api │ my-api                                               │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Api&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Api from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-api                                                              │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ApiEndpoint: https://7a38wlw431.execute-api.eu-west-2.amazonaws.com     │
│   ApiId: 7a38wlw431                                                       │
│   ApiKeySelectionExpression: \$request.header.x-api-key                    │
│   CreatedDate: 2021-10-14T17:37:14.000Z                                   │
│   DisableExecuteApiEndpoint: false                                        │
│   Name: my-api                                                            │
│   ProtocolType: HTTP                                                      │
│   RouteSelectionExpression: \$request.method \$request.path                 │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda             │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: my-api                                                          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ ApiGatewayV2::Api │ my-api                                               │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Api" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
