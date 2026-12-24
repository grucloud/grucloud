// docs/Providers/AWS/resources/APIGateway/Account.md
var frontmatter = {
	"id": "Account",
	"title": "Account"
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
var contentHtml = `<h1 id="account">Account</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Account</a>.</p>
<h2 id="sample-code">Sample code</h2>
<p>Update the api gateway account with a CloudWatch role:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Account&quot;,
    group: &quot;APIGateway&quot;,
    dependencies: () => ({
      cloudwatchRole: &quot;roleApiGatewayCloudWatch&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Account"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">cloudwatchRole</span>: <span class="hljs-string">"roleApiGatewayCloudWatch"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/updateaccountcommandinput.html">UpdateAccountCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/restapi-lambda">RestAPI with Lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-dynamodb-terraform">serverless-patterns apigw-dynamodb-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-dynamodb">serverless-patterns apigw-rest-api-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/WAFv2/wafv2-apigateway-rest">wafv2-apigateway-rest</a></li>
</ul>
<h2 id="list">List</h2>
<p>The account settings can be filtered with the <em>Account</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t APIGateway::Account
" style="position: relative;">gc l -t APIGateway::Account
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::Account from aws                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                               │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   cloudwatchRoleArn: arn:aws:iam::840541460064:role/roleApiGatewayCloudWat… │
│   throttleSettings:                                                         │
│     burstLimit: 5000                                                        │
│     rateLimit: 10000                                                        │
│   features:                                                                 │
│     - &quot;UsagePlans&quot;                                                          │
│   apiKeyVersion: 4                                                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────────┬──────────────────────────────────────────────────────┤
│ APIGateway::Account │ default                                              │
└─────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::Account from aws                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                               │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   cloudwatchRoleArn: arn:aws:iam::840541460064:role/roleApiGatewayCloudWat… │
│   throttleSettings:                                                         │
│     burstLimit: 5000                                                        │
│     rateLimit: 10000                                                        │
│   features:                                                                 │
│     - "UsagePlans"                                                          │
│   apiKeyVersion: 4                                                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────────┬──────────────────────────────────────────────────────┤
│ APIGateway::Account │ default                                              │
└─────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
