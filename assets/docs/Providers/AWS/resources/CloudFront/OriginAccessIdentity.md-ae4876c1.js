// docs/Providers/AWS/resources/CloudFront/OriginAccessIdentity.md
var frontmatter = {
	"id": "OriginAccessIdentity",
	"title": "Origin Access Identity"
};
var toc = { "children": [
	{
		"value": "Origin Access Identity example",
		"id": "origin-access-identity-example",
		"level": 2,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Properties",
			"id": "properties",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="origin-access-identity">Origin Access Identity</h1>
<p>Provides a Cloud Front Origin Access Identity.</p>
<h2 id="origin-access-identity-example">Origin Access Identity example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;OriginAccessIdentity&quot;,
    group: &quot;CloudFront&quot;,
    name: &quot;access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com&quot;,
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"OriginAccessIdentity"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudFront"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com"</span>,
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CloudFront/cloudfront-distribution/resources.js">cloudfront distribution with origin access identity</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudfront/interfaces/createcloudfrontoriginaccessidentitycommandinput.html">CreateCloudFrontOriginAccessIdentityCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Distribution.md">CloudFront Distribution</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="list">List</h2>
<p>List only the origin access identity with the <code>OriginAccessIdentity</code> type:</p>
<pre><code class="language-sh hljs" data-code="gc list -t OriginAccessIdentity
" style="position: relative;">gc list -t OriginAccessIdentity
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 2 CloudFront::OriginAccessIdentity from aws                                       │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   Id: E28BR2NCM61ACC                                                              │
│   S3CanonicalUserId: 150ac3256f69b06608714032dad52eb86811e42a3190b86e4c708a5f3d3… │
│   Comment: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.c… │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   Id: E2D1PSO5NWDAJ5                                                              │
│   S3CanonicalUserId: c52dc3a79c25203c847580ea5aad220c68fc6b263d7365971e7bf020799… │
│   Comment: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.c… │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├──────────────────────────────────┬───────────────────────────────────────────────┤
│ CloudFront::OriginAccessIdentity │ access-identity-cloudfront-demo.grucloud.org… │
│                                  │ access-identity-cloudfront-demo.grucloud.org… │
└──────────────────────────────────┴───────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t OriginAccessIdentity&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 2 CloudFront::OriginAccessIdentity from aws                                       │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   Id: E28BR2NCM61ACC                                                              │
│   S3CanonicalUserId: 150ac3256f69b06608714032dad52eb86811e42a3190b86e4c708a5f3d3… │
│   Comment: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.c… │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   Id: E2D1PSO5NWDAJ5                                                              │
│   S3CanonicalUserId: c52dc3a79c25203c847580ea5aad220c68fc6b263d7365971e7bf020799… │
│   Comment: access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.c… │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├──────────────────────────────────┬───────────────────────────────────────────────┤
│ CloudFront::OriginAccessIdentity │ access-identity-cloudfront-demo.grucloud.org… │
│                                  │ access-identity-cloudfront-demo.grucloud.org… │
└──────────────────────────────────┴───────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t OriginAccessIdentity" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
