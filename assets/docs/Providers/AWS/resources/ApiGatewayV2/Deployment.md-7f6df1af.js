// docs/Providers/AWS/resources/ApiGatewayV2/Deployment.md
var frontmatter = {
	"id": "Deployment",
	"title": "Deployment"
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
var contentHtml = `<h1 id="deployment">Deployment</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Deployment</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Api&quot;,
    group: &quot;ApiGatewayV2&quot;,
    name: &quot;my-api&quot;,
    properties: ({}) => ({
      ProtocolType: &quot;HTTP&quot;,
      ApiKeySelectionExpression: &quot;\$request.header.x-api-key&quot;,
      DisableExecuteApiEndpoint: false,
      RouteSelectionExpression: &quot;\$request.method \$request.path&quot;,
    }),
  },
  {
    type: &quot;Stage&quot;,
    group: &quot;ApiGatewayV2&quot;,
    name: &quot;my-api-stage-dev&quot;,
    properties: ({}) => ({
      AccessLogSettings: {
        Format:
          '\$context.identity.sourceIp - - [\$context.requestTime] &quot;\$context.httpMethod \$context.routeKey \$context.protocol&quot; \$context.status \$context.responseLength \$context.requestId',
      },
    }),
    dependencies: () => ({
      api: &quot;my-api&quot;,
      logGroup: &quot;lg-http-test&quot;,
    }),
  },
  {
    type: &quot;Deployment&quot;,
    group: &quot;ApiGatewayV2&quot;,
    dependencies: () => ({
      api: &quot;my-api&quot;,
      stage: &quot;my-api-stage-dev&quot;,
    }),
  },
  { type: &quot;LogGroup&quot;, group: &quot;CloudWatchLogs&quot;, name: &quot;lg-http-test&quot; },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Api"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-api"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ProtocolType</span>: <span class="hljs-string">"HTTP"</span>,
      <span class="hljs-title class_">ApiKeySelectionExpression</span>: <span class="hljs-string">"\$request.header.x-api-key"</span>,
      <span class="hljs-title class_">DisableExecuteApiEndpoint</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">RouteSelectionExpression</span>: <span class="hljs-string">"\$request.method \$request.path"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Stage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-api-stage-dev"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AccessLogSettings</span>: {
        <span class="hljs-title class_">Format</span>:
          <span class="hljs-string">'\$context.identity.sourceIp - - [\$context.requestTime] "\$context.httpMethod \$context.routeKey \$context.protocol" \$context.status \$context.responseLength \$context.requestId'</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">logGroup</span>: <span class="hljs-string">"lg-http-test"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Deployment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">stage</span>: <span class="hljs-string">"my-api-stage-dev"</span>,
    }),
  },
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"LogGroup"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"lg-http-test"</span> },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createdeploymentcommandinput.html">CreateDeploymentCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Api.md">API</a></li>
<li><a href="./Stage.md">Stage</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Deployments can be filtered with the <em>Deployment</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Deployment
" style="position: relative;">gc l -t ApiGatewayV2::Deployment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Deployment from aws                        │
├────────────────────────────────────────────────────────────┤
│ name: deployment::my-api                                   │
│ managedByUs: Yes                                           │
│ live:                                                      │
│   AutoDeployed: false                                      │
│   CreatedDate: 2022-03-10T02:57:19.000Z                    │
│   DeploymentId: dni6x2                                     │
│   DeploymentStatus: DEPLOYED                               │
│   ApiId: kfd5t0wyr4                                        │
│   ApiName: my-api                                          │
│                                                            │
└────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├──────────────────────────┬────────────────────────────────┤
│ ApiGatewayV2::Deployment │ deployment::my-api             │
└──────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Deployment&quot; executed in 5s, 214 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Deployment from aws                        │
├────────────────────────────────────────────────────────────┤
│ name: deployment::my-api                                   │
│ managedByUs: Yes                                           │
│ live:                                                      │
│   AutoDeployed: false                                      │
│   CreatedDate: 2022-03-10T02:57:19.000Z                    │
│   DeploymentId: dni6x2                                     │
│   DeploymentStatus: DEPLOYED                               │
│   ApiId: kfd5t0wyr4                                        │
│   ApiName: my-api                                          │
│                                                            │
└────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├──────────────────────────┬────────────────────────────────┤
│ ApiGatewayV2::Deployment │ deployment::my-api             │
└──────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Deployment" executed in 5s, 214 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
