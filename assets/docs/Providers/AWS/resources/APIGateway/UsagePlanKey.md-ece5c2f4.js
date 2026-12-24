// docs/Providers/AWS/resources/APIGateway/UsagePlanKey.md
var frontmatter = {
	"id": "UsagePlanKey",
	"title": "Usage Plan Key"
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
var contentHtml = `<h1 id="usage-plan-key">Usage Plan Key</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Usage Plan</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UsagePlanKey&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({}) => ({
      name: &quot;apigw-dynamodb-terraform-api-key&quot;,
    }),
    dependencies: ({}) => ({
      usagePlan: &quot;apigw-dynamodb-terraform-usage-plan&quot;,
      apiKey: &quot;apigw-dynamodb-terraform-api-key&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UsagePlanKey"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"apigw-dynamodb-terraform-api-key"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">usagePlan</span>: <span class="hljs-string">"apigw-dynamodb-terraform-usage-plan"</span>,
      <span class="hljs-attr">apiKey</span>: <span class="hljs-string">"apigw-dynamodb-terraform-api-key"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createusageplankeycommandinput.html">CreateUsagePlanKeyCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./UsagePlan.md">Usage Plan</a></li>
<li><a href="./ApiKey.md">Api Key</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-dynamodb-terraform">apigw-rest-api-dynamodb</a></li>
</ul>
<h2 id="list">List</h2>
<p>The user plan keys can be filtered with the <em>APIGateway::UsagePlanKey</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t APIGateway::UsagePlanKey
" style="position: relative;">gc l -t APIGateway::UsagePlanKey
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::UsagePlanKey from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: apigw-dynamodb-terraform-api-key                                                │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   keyId: jpbzsnsj3g                                                                   │
│   keyType: API_KEY                                                                    │
│   id: MdD7yuZNMRtDSMQ8zdaT2jfd4MdPaXY7gsA4MyFd                                        │
│   name: apigw-dynamodb-terraform-api-key                                              │
│   usagePlanId: 51i8nl                                                                 │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────┬───────────────────────────────────────────────────────────┤
│ APIGateway::UsagePlanKey │ apigw-dynamodb-terraform-api-key                          │
└──────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t APIGateway::UsagePlanKey&quot; executed in 7s, 109 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::UsagePlanKey from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: apigw-dynamodb-terraform-api-key                                                │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   keyId: jpbzsnsj3g                                                                   │
│   keyType: API_KEY                                                                    │
│   id: MdD7yuZNMRtDSMQ8zdaT2jfd4MdPaXY7gsA4MyFd                                        │
│   name: apigw-dynamodb-terraform-api-key                                              │
│   usagePlanId: 51i8nl                                                                 │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────┬───────────────────────────────────────────────────────────┤
│ APIGateway::UsagePlanKey │ apigw-dynamodb-terraform-api-key                          │
└──────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t APIGateway::UsagePlanKey" executed in 7s, 109 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
