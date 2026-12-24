// docs/Providers/AWS/resources/ApiGatewayV2/Route.md
var frontmatter = {
	"id": "Route",
	"title": "Route"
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
var contentHtml = `<h1 id="route">Route</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Route</a>.</p>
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
    type: &quot;Authorizer&quot;,
    group: &quot;ApiGatewayV2&quot;,
    name: &quot;authorizer-auth0&quot;,
    properties: ({}) => ({
      AuthorizerType: &quot;JWT&quot;,
      IdentitySource: [&quot;\$request.header.Authorization&quot;],
      JwtConfiguration: {
        Audience: [&quot;https://api.grucloud.org&quot;],
        Issuer: &quot;https://dev-zojrhsju.us.auth0.com/&quot;,
      },
    }),
    dependencies: () => ({
      api: &quot;my-api&quot;,
    }),
  },
  {
    type: &quot;Integration&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ConnectionType: &quot;INTERNET&quot;,
      IntegrationMethod: &quot;POST&quot;,
      IntegrationType: &quot;AWS_PROXY&quot;,
      PayloadFormatVersion: &quot;2.0&quot;,
    }),
    dependencies: () => ({
      api: &quot;my-api&quot;,
      lambdaFunction: &quot;my-function&quot;,
    }),
  },
  {
    type: &quot;Route&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ApiKeyRequired: false,
      AuthorizationType: &quot;JWT&quot;,
      RouteKey: &quot;ANY /my-function&quot;,
    }),
    dependencies: () => ({
      api: &quot;my-api&quot;,
      integration: &quot;integration::my-api::my-function&quot;,
      authorizer: &quot;authorizer-auth0&quot;,
    }),
  },
  { type: &quot;LogGroup&quot;, group: &quot;CloudWatchLogs&quot;, name: &quot;lg-http-test&quot; },
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    name: &quot;lambda-role&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;lambda.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
    }),
    dependencies: () => ({
      policies: [&quot;lambda-policy&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;lambda-policy&quot;,
    properties: ({}) => ({
      PolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Action: [&quot;logs:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow logs&quot;,
    }),
  },
  {
    type: &quot;Function&quot;,
    group: &quot;Lambda&quot;,
    name: &quot;my-function&quot;,
    properties: ({}) => ({
      Handler: &quot;my-function.handler&quot;,
      PackageType: &quot;Zip&quot;,
      Runtime: &quot;nodejs14.x&quot;,
      Description: &quot;&quot;,
      Timeout: 3,
      MemorySize: 128,
    }),
    dependencies: () => ({
      role: &quot;lambda-role&quot;,
    }),
  },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Authorizer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"authorizer-auth0"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AuthorizerType</span>: <span class="hljs-string">"JWT"</span>,
      <span class="hljs-title class_">IdentitySource</span>: [<span class="hljs-string">"\$request.header.Authorization"</span>],
      <span class="hljs-title class_">JwtConfiguration</span>: {
        <span class="hljs-title class_">Audience</span>: [<span class="hljs-string">"https://api.grucloud.org"</span>],
        <span class="hljs-title class_">Issuer</span>: <span class="hljs-string">"https://dev-zojrhsju.us.auth0.com/"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Integration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionType</span>: <span class="hljs-string">"INTERNET"</span>,
      <span class="hljs-title class_">IntegrationMethod</span>: <span class="hljs-string">"POST"</span>,
      <span class="hljs-title class_">IntegrationType</span>: <span class="hljs-string">"AWS_PROXY"</span>,
      <span class="hljs-title class_">PayloadFormatVersion</span>: <span class="hljs-string">"2.0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"my-function"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ApiKeyRequired</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">AuthorizationType</span>: <span class="hljs-string">"JWT"</span>,
      <span class="hljs-title class_">RouteKey</span>: <span class="hljs-string">"ANY /my-function"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">api</span>: <span class="hljs-string">"my-api"</span>,
      <span class="hljs-attr">integration</span>: <span class="hljs-string">"integration::my-api::my-function"</span>,
      <span class="hljs-attr">authorizer</span>: <span class="hljs-string">"authorizer-auth0"</span>,
    }),
  },
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"LogGroup"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"lg-http-test"</span> },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"lambda-role"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"lambda.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"lambda-policy"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"lambda-policy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"logs:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow logs"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Function"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Lambda"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-function"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Handler</span>: <span class="hljs-string">"my-function.handler"</span>,
      <span class="hljs-title class_">PackageType</span>: <span class="hljs-string">"Zip"</span>,
      <span class="hljs-title class_">Runtime</span>: <span class="hljs-string">"nodejs14.x"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">Timeout</span>: <span class="hljs-number">3</span>,
      <span class="hljs-title class_">MemorySize</span>: <span class="hljs-number">128</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"lambda-role"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createroutecommandinput.html">CreateRouteCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Api.md">API</a></li>
<li><a href="./Integration.md">Integration</a></li>
<li><a href="./Authorizer.md">Authorizer</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Routes can be filtered with the <em>ApiGatewayV2::Route</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Route
" style="position: relative;">gc l -t ApiGatewayV2::Route
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 7/7
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Route from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: route::my-api::ANY /my-function                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiKeyRequired: false                                                            │
│   AuthorizationType: NONE                                                          │
│   RouteId: ytbyc2l                                                                 │
│   RouteKey: ANY /my-function                                                       │
│   Target: integrations/tcymupe                                                     │
│   ApiId: 7a38wlw431                                                                │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: my-api                                                                   │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────┬─────────────────────────────────────────────────────────────┤
│ ApiGatewayV2::Route │ route::my-api::ANY /my-function                             │
└─────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Route&quot; executed in 11s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 7/7
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Route from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: route::my-api::ANY /my-function                                              │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiKeyRequired: false                                                            │
│   AuthorizationType: NONE                                                          │
│   RouteId: ytbyc2l                                                                 │
│   RouteKey: ANY /my-function                                                       │
│   Target: integrations/tcymupe                                                     │
│   ApiId: 7a38wlw431                                                                │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-managed-by: grucloud                                                        │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: my-api                                                                   │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────┬─────────────────────────────────────────────────────────────┤
│ ApiGatewayV2::Route │ route::my-api::ANY /my-function                             │
└─────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Route" executed in 11s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
