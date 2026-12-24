// docs/Providers/AWS/resources/ApiGatewayV2/Stage.md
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
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Stage</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Stage&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      AccessLogSettings: {
        Format:
          '\$context.identity.sourceIp - - [\$context.requestTime] &quot;\$context.httpMethod \$context.routeKey \$context.protocol&quot; \$context.status \$context.responseLength \$context.requestId',
      },
      StageName: &quot;my-api-stage-dev&quot;,
    }),
    dependencies: () => ({
      api: &quot;my-api&quot;,
      logGroup: &quot;lg-http-test&quot;,
    }),
  },
  { type: &quot;LogGroup&quot;, group: &quot;CloudWatchLogs&quot;, name: &quot;lg-http-test&quot; },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Stage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AccessLogSettings</span>: {
        <span class="hljs-title class_">Format</span>:
          <span class="hljs-string">'\$context.identity.sourceIp - - [\$context.requestTime] "\$context.httpMethod \$context.routeKey \$context.protocol" \$context.status \$context.responseLength \$context.requestId'</span>,
      },
      <span class="hljs-title class_">StageName</span>: <span class="hljs-string">"my-api-stage-dev"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">logGroup</span>: <span class="hljs-string">"lg-http-test"</span>,
    }),
  },
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"LogGroup"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"lg-http-test"</span> },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createstagecommandinput.html">CreateStageCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Api.md">API</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatch LogGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Deployment.md">Deployment</a></li>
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
<p>The Stages can be filtered with the <em>ApiGatewayV2::Stage</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Stage
" style="position: relative;">gc l -t ApiGatewayV2::Stage
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Stage from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-api-stage-dev                                                             │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   AccessLogSettings:                                                               │
│     DestinationArn: arn:aws:logs:eu-west-2:840541460064:log-group:lg-http-test     │
│     Format: \$context.identity.sourceIp - - [\$context.requestTime] &quot;\$context.httpM… │
│   CreatedDate: 2021-10-14T17:37:16.000Z                                            │
│   DefaultRouteSettings:                                                            │
│     DetailedMetricsEnabled: false                                                  │
│   DeploymentId: icit03                                                             │
│   LastUpdatedDate: 2021-10-14T17:37:41.000Z                                        │
│   RouteSettings:                                                                   │
│   StageName: my-api-stage-dev                                                      │
│   StageVariables:                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: my-api-stage-dev                                                         │
│   ApiId: 7a38wlw431                                                                │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────┬─────────────────────────────────────────────────────────────┤
│ ApiGatewayV2::Stage │ my-api-stage-dev                                            │
└─────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Stage&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Stage from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-api-stage-dev                                                             │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   AccessLogSettings:                                                               │
│     DestinationArn: arn:aws:logs:eu-west-2:840541460064:log-group:lg-http-test     │
│     Format: \$context.identity.sourceIp - - [\$context.requestTime] "\$context.httpM… │
│   CreatedDate: 2021-10-14T17:37:16.000Z                                            │
│   DefaultRouteSettings:                                                            │
│     DetailedMetricsEnabled: false                                                  │
│   DeploymentId: icit03                                                             │
│   LastUpdatedDate: 2021-10-14T17:37:41.000Z                                        │
│   RouteSettings:                                                                   │
│   StageName: my-api-stage-dev                                                      │
│   StageVariables:                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: my-api-stage-dev                                                         │
│   ApiId: 7a38wlw431                                                                │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────┬─────────────────────────────────────────────────────────────┤
│ ApiGatewayV2::Stage │ my-api-stage-dev                                            │
└─────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Stage" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
