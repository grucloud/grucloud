// docs/Providers/AWS/resources/ApiGatewayV2/Integration.md
var frontmatter = {
	"id": "Integration",
	"title": "Integration"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
		"level": 2,
		"children": [
			{
				"value": "Lambda integration",
				"id": "lambda-integration",
				"level": 3,
				"children": []
			},
			{
				"value": "Load Balancer integration",
				"id": "load-balancer-integration",
				"level": 3,
				"children": []
			},
			{
				"value": "Event Bus integration",
				"id": "event-bus-integration",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="integration">Integration</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Integration</a>.</p>
<h2 id="sample-code">Sample code</h2>
<h3 id="lambda-integration">Lambda integration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Integration&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ConnectionType: &quot;INTERNET&quot;,
      IntegrationMethod: &quot;POST&quot;,
      IntegrationType: &quot;AWS_PROXY&quot;,
      PayloadFormatVersion: &quot;2.0&quot;,
    }),
    dependencies: ({}) => ({
      api: &quot;my-api&quot;,
      lambdaFunction: &quot;my-function&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Integration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionType</span>: <span class="hljs-string">"INTERNET"</span>,
      <span class="hljs-title class_">IntegrationMethod</span>: <span class="hljs-string">"POST"</span>,
      <span class="hljs-title class_">IntegrationType</span>: <span class="hljs-string">"AWS_PROXY"</span>,
      <span class="hljs-title class_">PayloadFormatVersion</span>: <span class="hljs-string">"2.0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"my-function"</span>,
    }),
  },
];
</code></pre>
<h3 id="load-balancer-integration">Load Balancer integration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Integration&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ConnectionType: &quot;VPC_LINK&quot;,
      Description: &quot;API Integration with AWS Fargate Service&quot;,
      IntegrationMethod: &quot;GET&quot;,
      IntegrationType: &quot;HTTP_PROXY&quot;,
      PayloadFormatVersion: &quot;1.0&quot;,
    }),
    dependencies: ({}) => ({
      api: &quot;ApigwFargate&quot;,
      listener: &quot;listener::CdkSt-MyFar-RZX6AW5H3B08::HTTP::80&quot;,
      vpcLink: &quot;V2 VPC Link&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Integration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionType</span>: <span class="hljs-string">"VPC_LINK"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"API Integration with AWS Fargate Service"</span>,
      <span class="hljs-title class_">IntegrationMethod</span>: <span class="hljs-string">"GET"</span>,
      <span class="hljs-title class_">IntegrationType</span>: <span class="hljs-string">"HTTP_PROXY"</span>,
      <span class="hljs-title class_">PayloadFormatVersion</span>: <span class="hljs-string">"1.0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"ApigwFargate"</span>,
      <span class="hljs-attr">listener</span>: <span class="hljs-string">"listener::CdkSt-MyFar-RZX6AW5H3B08::HTTP::80"</span>,
      <span class="hljs-attr">vpcLink</span>: <span class="hljs-string">"V2 VPC Link"</span>,
    }),
  },
];
</code></pre>
<h3 id="event-bus-integration">Event Bus integration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Integration&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ConnectionType: &quot;INTERNET&quot;,
      IntegrationSubtype: &quot;EventBridge-PutEvents&quot;,
      IntegrationType: &quot;AWS_PROXY&quot;,
      PayloadFormatVersion: &quot;1.0&quot;,
      RequestParameters: {
        DetailType: &quot;MyDetailType&quot;,
        Source: &quot;WebApp&quot;,
        Detail: &quot;\$request.body&quot;,
      },
      TimeoutInMillis: 10000,
    }),
    dependencies: ({}) => ({
      api: &quot;MyHttpApi&quot;,
      eventBus: &quot;MyEventBus&quot;,
      role: &quot;ApiEventbridgeStack-EventBridgeIntegrationRoleB322-V1AK3L262GGK&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Integration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionType</span>: <span class="hljs-string">"INTERNET"</span>,
      <span class="hljs-title class_">IntegrationSubtype</span>: <span class="hljs-string">"EventBridge-PutEvents"</span>,
      <span class="hljs-title class_">IntegrationType</span>: <span class="hljs-string">"AWS_PROXY"</span>,
      <span class="hljs-title class_">PayloadFormatVersion</span>: <span class="hljs-string">"1.0"</span>,
      <span class="hljs-title class_">RequestParameters</span>: {
        <span class="hljs-title class_">DetailType</span>: <span class="hljs-string">"MyDetailType"</span>,
        <span class="hljs-title class_">Source</span>: <span class="hljs-string">"WebApp"</span>,
        <span class="hljs-title class_">Detail</span>: <span class="hljs-string">"\$request.body"</span>,
      },
      <span class="hljs-title class_">TimeoutInMillis</span>: <span class="hljs-number">10000</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"MyHttpApi"</span>,
      <span class="hljs-attr">eventBus</span>: <span class="hljs-string">"MyEventBus"</span>,
      <span class="hljs-attr">role</span>: <span class="hljs-string">"ApiEventbridgeStack-EventBridgeIntegrationRoleB322-V1AK3L262GGK"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createintegrationcommandinput.html">CreateIntegrationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Api.md">API</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../CloudWatchEvents/EventBus.md">Event Bus</a></li>
<li><a href="../ElasticLoadBalancingV2/Listener.md">Load Balancer Listener</a></li>
<li><a href="./VpcLink.md">Vpc Link</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Route.md">Route</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">apigw-vpclink-pvt-alb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">apigw-fargate-cdk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-http-api-eventbridge">apigw-http-api-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-websocket-api-lambda">apigw-websocket-api-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">cognito-httpapi</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Integrations can be filtered with the <em>ApiGatewayV2::Integration</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Integration
" style="position: relative;">gc l -t ApiGatewayV2::Integration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Integration from aws                                               │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: integration::my-api::my-function                                             │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ConnectionType: INTERNET                                                         │
│   IntegrationId: tcymupe                                                           │
│   IntegrationMethod: POST                                                          │
│   IntegrationType: AWS_PROXY                                                       │
│   IntegrationUri: arn:aws:lambda:eu-west-2:840541460064:function:my-function       │
│   PayloadFormatVersion: 2.0                                                        │
│   TimeoutInMillis: 30000                                                           │
│   ApiId: 7a38wlw431                                                                │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├───────────────────────────┬───────────────────────────────────────────────────────┤
│ ApiGatewayV2::Integration │ integration::my-api::my-function                      │
└───────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Integration&quot; executed in 10s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Integration from aws                                               │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: integration::my-api::my-function                                             │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ConnectionType: INTERNET                                                         │
│   IntegrationId: tcymupe                                                           │
│   IntegrationMethod: POST                                                          │
│   IntegrationType: AWS_PROXY                                                       │
│   IntegrationUri: arn:aws:lambda:eu-west-2:840541460064:function:my-function       │
│   PayloadFormatVersion: 2.0                                                        │
│   TimeoutInMillis: 30000                                                           │
│   ApiId: 7a38wlw431                                                                │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├───────────────────────────┬───────────────────────────────────────────────────────┤
│ ApiGatewayV2::Integration │ integration::my-api::my-function                      │
└───────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Integration" executed in 10s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
