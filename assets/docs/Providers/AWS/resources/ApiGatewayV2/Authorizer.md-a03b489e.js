// docs/Providers/AWS/resources/ApiGatewayV2/Authorizer.md
var frontmatter = {
	"id": "Authorizer",
	"title": "Authorizer"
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
var contentHtml = `<h1 id="authorizer">Authorizer</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Authorizer</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Authorizer&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      Name: &quot;authorizer-auth0&quot;,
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
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Authorizer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"authorizer-auth0"</span>,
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
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createauthorizercommandinput.html">CreateAuthorizerCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Api.md">API</a></li>
<li><a href="../CognitoIdentityServiceProvider/UserPool.md">User Pool</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">cognito-httpapi</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Authorizers can be filtered with the <em>ApiGatewayV2::Authorizer</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::Authorizer
" style="position: relative;">gc l -t ApiGatewayV2::Authorizer
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Authorizer from aws                        │
├────────────────────────────────────────────────────────────┤
│ name: authorizer-auth0                                     │
│ managedByUs: Yes                                           │
│ live:                                                      │
│   AuthorizerId: m9cvw2                                     │
│   AuthorizerType: JWT                                      │
│   IdentitySource:                                          │
│     - &quot;\$request.header.Authorization&quot;                      │
│   JwtConfiguration:                                        │
│     Audience:                                              │
│       - &quot;https://api.grucloud.org&quot;                         │
│     Issuer: https://dev-zojrhsju.us.auth0.com/             │
│   Name: authorizer-auth0                                   │
│   ApiId: kfd5t0wyr4                                        │
│   ApiName: my-api                                          │
│                                                            │
└────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├──────────────────────────┬────────────────────────────────┤
│ ApiGatewayV2::Authorizer │ authorizer-auth0               │
└──────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::Authorizer&quot; executed in 4s, 211 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::Authorizer from aws                        │
├────────────────────────────────────────────────────────────┤
│ name: authorizer-auth0                                     │
│ managedByUs: Yes                                           │
│ live:                                                      │
│   AuthorizerId: m9cvw2                                     │
│   AuthorizerType: JWT                                      │
│   IdentitySource:                                          │
│     - "\$request.header.Authorization"                      │
│   JwtConfiguration:                                        │
│     Audience:                                              │
│       - "https://api.grucloud.org"                         │
│     Issuer: https://dev-zojrhsju.us.auth0.com/             │
│   Name: authorizer-auth0                                   │
│   ApiId: kfd5t0wyr4                                        │
│   ApiName: my-api                                          │
│                                                            │
└────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├──────────────────────────┬────────────────────────────────┤
│ ApiGatewayV2::Authorizer │ authorizer-auth0               │
└──────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::Authorizer" executed in 4s, 211 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
