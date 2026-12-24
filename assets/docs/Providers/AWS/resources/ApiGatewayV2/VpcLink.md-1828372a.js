// docs/Providers/AWS/resources/ApiGatewayV2/VpcLink.md
var frontmatter = {
	"id": "VpcLink",
	"title": "Vpc Link"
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
var contentHtml = `<h1 id="vpc-link">Vpc Link</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/vpc-links/list">Api Gateway Vpc Link</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcLink&quot;,
    group: &quot;ApiGatewayV2&quot;,
    properties: () => ({
      Name: &quot;APIGWVpcLinkToPrivateHTTPEndpoint&quot;,
    }),
    dependencies: () => ({
      subnets: [
        &quot;vpclink-ex-subnet-private1-us-east-1a&quot;,
        &quot;vpclink-ex-subnet-private2-us-east-1b&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcLink"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"APIGWVpcLinkToPrivateHTTPEndpoint"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"vpclink-ex-subnet-private1-us-east-1a"</span>,
        <span class="hljs-string">"vpclink-ex-subnet-private2-us-east-1b"</span>,
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/modules/createvpclinkrequest.html">CreateVpcLinkRequest</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">Security Group</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">serverless-patterns apigw-fargate-cdk</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">serverless-patterns apigw-vpclink-pvt-alb</a></p>
</li>
</ul>
<h2 id="list">List</h2>
<p>The voc links can be filtered with the <em>ApiGatewayV2::VpcLink</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::VpcLink
" style="position: relative;">gc l -t ApiGatewayV2::VpcLink
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::VpcLink from aws                                     │
├──────────────────────────────────────────────────────────────────────┤
│ name: APIGWVpcLinkToPrivateHTTPEndpoint                              │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreatedDate: 2022-04-05T22:13:41.000Z                              │
│   Name: APIGWVpcLinkToPrivateHTTPEndpoint                            │
│   SecurityGroupIds: []                                               │
│   SubnetIds:                                                         │
│     - &quot;subnet-0ac827558cf456898&quot;                                     │
│     - &quot;subnet-02f1c00b0494f7c24&quot;                                     │
│   Tags:                                                              │
│   VpcLinkId: 6pbmwg                                                  │
│   VpcLinkStatus: AVAILABLE                                           │
│   VpcLinkStatusMessage: VPC link is ready to route traffic           │
│   VpcLinkVersion: V2                                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────┬─────────────────────────────────────────────┤
│ ApiGatewayV2::VpcLink │ APIGWVpcLinkToPrivateHTTPEndpoint           │
└───────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t VpcLink&quot; executed in 5s, 184 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::VpcLink from aws                                     │
├──────────────────────────────────────────────────────────────────────┤
│ name: APIGWVpcLinkToPrivateHTTPEndpoint                              │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreatedDate: 2022-04-05T22:13:41.000Z                              │
│   Name: APIGWVpcLinkToPrivateHTTPEndpoint                            │
│   SecurityGroupIds: []                                               │
│   SubnetIds:                                                         │
│     - "subnet-0ac827558cf456898"                                     │
│     - "subnet-02f1c00b0494f7c24"                                     │
│   Tags:                                                              │
│   VpcLinkId: 6pbmwg                                                  │
│   VpcLinkStatus: AVAILABLE                                           │
│   VpcLinkStatusMessage: VPC link is ready to route traffic           │
│   VpcLinkVersion: V2                                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────┬─────────────────────────────────────────────┤
│ ApiGatewayV2::VpcLink │ APIGWVpcLinkToPrivateHTTPEndpoint           │
└───────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t VpcLink" executed in 5s, 184 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
