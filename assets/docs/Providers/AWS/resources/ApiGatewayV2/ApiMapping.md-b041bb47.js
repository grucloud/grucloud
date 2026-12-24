// docs/Providers/AWS/resources/ApiGatewayV2/ApiMapping.md
var frontmatter = {
	"id": "ApiMapping",
	"title": "ApiMapping"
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
var contentHtml = `<h1 id="api-mapping">ApiMapping</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 ApiMapping</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ApiMapping&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: ({}) => ({
      ApiMappingKey: &quot;&quot;,
    }),
    dependencies: () => ({
      domainName: &quot;grucloud.org&quot;,
      stage: &quot;my-api::stage-dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ApiMapping"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ApiMappingKey</span>: <span class="hljs-string">""</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domainName</span>: <span class="hljs-string">"grucloud.org"</span>,
      <span class="hljs-attr">stage</span>: <span class="hljs-string">"my-api::stage-dev"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createapimappingcommandinput.html">CreateApiMappingCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Stage.md">Stage</a></li>
<li><a href="./DomainName.md">DomainName</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
</ul>
<h2 id="list">List</h2>
<p>The ApiMappings can be filtered with the <em>ApiGatewayV2::ApiMapping</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::ApiMapping
" style="position: relative;">gc l -t ApiGatewayV2::ApiMapping
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::ApiMapping from aws                                                │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: apimapping::grucloud.org::my-api::my-api-stage-dev::                         │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiId: 7a38wlw431                                                                │
│   ApiMappingId: k2qu32                                                             │
│   ApiMappingKey:                                                                   │
│   Stage: my-api-stage-dev                                                          │
│   DomainName: grucloud.org                                                         │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-managed-by: grucloud                                                        │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────────┬────────────────────────────────────────────────────────┤
│ ApiGatewayV2::ApiMapping │ apimapping::grucloud.org::my-api::my-api-stage-dev::   │
└──────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::ApiMapping from aws                                                │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: apimapping::grucloud.org::my-api::my-api-stage-dev::                         │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiId: 7a38wlw431                                                                │
│   ApiMappingId: k2qu32                                                             │
│   ApiMappingKey:                                                                   │
│   Stage: my-api-stage-dev                                                          │
│   DomainName: grucloud.org                                                         │
│   ApiName: my-api                                                                  │
│   Tags:                                                                            │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-managed-by: grucloud                                                        │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────────┬────────────────────────────────────────────────────────┤
│ ApiGatewayV2::ApiMapping │ apimapping::grucloud.org::my-api::my-api-stage-dev::   │
└──────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
