// docs/Providers/AWS/resources/APIGateway/ApiKey.md
var frontmatter = {
	"id": "ApiKey",
	"title": "ApiKey"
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
var contentHtml = `<h1 id="api-key">ApiKey</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Api Key</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ApiKey&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({}) => ({
      name: &quot;my-key&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ApiKey"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"my-key"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createapikeycommandinput.html">create properties</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./UsagePlanKey.md">Usage Plan Key</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/restapi-lambda">RestAPI with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-dynamodb-terraform">serverless-patterns apigw-dynamodb-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/WAFv2/wafv2-apigateway-rest">wafv2-apigateway-rest</a></li>
</ul>
<h2 id="list">List</h2>
<p>The api Keys can be filtered with the <em>ApiKey</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiKey
" style="position: relative;">gc l -t ApiKey
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::ApiKey from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-key                                                         │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   id: nt8ab7856k                                                     │
│   name: my-key                                                       │
│   enabled: true                                                      │
│   createdDate: 2021-11-18T22:49:50.000Z                              │
│   lastUpdatedDate: 2021-11-18T22:49:50.000Z                          │
│   stageKeys: []                                                      │
│   tags:                                                              │
│     Name: my-key                                                     │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lamb… │
│     gc-stage: dev                                                    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├────────────────────┬────────────────────────────────────────────────┤
│ APIGateway::ApiKey │ my-key                                         │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiKey&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::ApiKey from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-key                                                         │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   id: nt8ab7856k                                                     │
│   name: my-key                                                       │
│   enabled: true                                                      │
│   createdDate: 2021-11-18T22:49:50.000Z                              │
│   lastUpdatedDate: 2021-11-18T22:49:50.000Z                          │
│   stageKeys: []                                                      │
│   tags:                                                              │
│     Name: my-key                                                     │
│     gc-created-by-provider: aws                                      │
│     gc-managed-by: grucloud                                          │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lamb… │
│     gc-stage: dev                                                    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├────────────────────┬────────────────────────────────────────────────┤
│ APIGateway::ApiKey │ my-key                                         │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiKey" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
