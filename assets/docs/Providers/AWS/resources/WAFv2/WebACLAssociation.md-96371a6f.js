// docs/Providers/AWS/resources/WAFv2/WebACLAssociation.md
var frontmatter = {
	"id": "WebACLAssociation",
	"title": "WebACL   Association"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": [
			{
				"value": "Graphql Api",
				"id": "graphql-api",
				"level": 3,
				"children": []
			},
			{
				"value": "Rest Api Gateway",
				"id": "rest-api-gateway",
				"level": 3,
				"children": []
			},
			{
				"value": "Load Balancer",
				"id": "load-balancer",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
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
		"value": "Properties",
		"id": "properties",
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
var contentHtml = `<h1 id="web-acl-association">WebACL   Association</h1>
<p>Manage a <a href="https://console.aws.amazon.com/wafv2/homev2/web-acls">WAFv2 WebACLAssociation</a>.</p>
<h2 id="example">Example</h2>
<h3 id="graphql-api">Graphql Api</h3>
<p>Associate a Graphql Api with a WebACL:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebACLAssociation&quot;,
    group: &quot;WAFv2&quot;,
    dependencies: ({}) => ({
      webAcl: &quot;my-waf&quot;,
      graphql: &quot;cdk-notes-appsync-api&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebACLAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"WAFv2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">webAcl</span>: <span class="hljs-string">"my-waf"</span>,
      <span class="hljs-attr">graphql</span>: <span class="hljs-string">"cdk-notes-appsync-api"</span>,
    }),
  },
];
</code></pre>
<h3 id="rest-api-gateway">Rest Api Gateway</h3>
<p>Associate a Rest Api Gateway stage with a WebACL:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebACLAssociation&quot;,
    group: &quot;WAFv2&quot;,
    dependencies: ({}) => ({
      webAcl: &quot;my-webacl&quot;,
      apiGatewayStage: &quot;dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebACLAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"WAFv2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">webAcl</span>: <span class="hljs-string">"my-webacl"</span>,
      <span class="hljs-attr">apiGatewayStage</span>: <span class="hljs-string">"dev"</span>,
    }),
  },
];
</code></pre>
<h3 id="load-balancer">Load Balancer</h3>
<p>Associate a load balancer with a WebACL:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebACLAssociation&quot;,
    group: &quot;WAFv2&quot;,
    dependencies: ({}) => ({
      webAcl: &quot;my-webacl&quot;,
      loadBalancer: &quot;alb&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebACLAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"WAFv2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">webAcl</span>: <span class="hljs-string">"my-webacl"</span>,
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"alb"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-apigateway-rest">WebACL with REST Api Gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-graphql">WebACL with Graphql</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-loadbalancer">WebACL with Load Balancer</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./WebACL.md">WebACL</a></li>
<li><a href="../APIGateway/Stage.md">ApiGateway Stage</a></li>
<li><a href="../AppSync/GraphqlApi.md">AppSync Graphqlapi</a></li>
<li><a href="../ElasticLoadBalancingV2/Listener.md">ELBv2 LoadBalancer</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-wafv2/interfaces/associatewebaclcommandinput.html">AssociateWebACLCommandInput</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t WAFv2::WebACLAssociation
" style="position: relative;">gc l -t WAFv2::WebACLAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 7/7
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACLAssociation from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: webacl-assoc::arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58a… │
│ managedByUs: NO                                                                           │
│ live:                                                                                     │
│   WebACLArn: arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58abea-cbb… │
│   ResourceArn: arn:aws:apigateway:us-east-1::/restapis/6h9sdenxbj/stages/dev              │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├──────────────────────────┬───────────────────────────────────────────────────────────────┤
│ WAFv2::WebACLAssociation │ webacl-assoc::arn:aws:wafv2:us-east-1:840541460064:regional/… │
└──────────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t WAFv2::WebACLAssociation&quot; executed in 6s, 122 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 7/7
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACLAssociation from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: webacl-assoc::arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58a… │
│ managedByUs: NO                                                                           │
│ live:                                                                                     │
│   WebACLArn: arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58abea-cbb… │
│   ResourceArn: arn:aws:apigateway:us-east-1::/restapis/6h9sdenxbj/stages/dev              │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├──────────────────────────┬───────────────────────────────────────────────────────────────┤
│ WAFv2::WebACLAssociation │ webacl-assoc::arn:aws:wafv2:us-east-1:840541460064:regional/… │
└──────────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t WAFv2::WebACLAssociation" executed in 6s, 122 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
