// docs/Providers/AWS/resources/WAFv2/WebACLCloudFront.md
var frontmatter = {
	"id": "WebACLCloudFront",
	"title": "WebACL CloudFront"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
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
var contentHtml = `<h1 id="web-acl-cloud-front">WebACL CloudFront</h1>
<p>Manage a <a href="https://console.aws.amazon.com/wafv2/homev2/web-acls">WAFv2 WebACL</a> for CloudFront.</p>
<h2 id="example">Example</h2>
<p>Create a WebACL:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebACLCloudFront&quot;,
    group: &quot;WAFv2&quot;,
    properties: ({}) => ({
      Capacity: 0,
      DefaultAction: {
        Allow: {},
      },
      ManagedByFirewallManager: false,
      Name: &quot;webacl-cloudfront&quot;,
      Rules: [],
      VisibilityConfig: {
        CloudWatchMetricsEnabled: true,
        MetricName: &quot;webacl-cloudfront&quot;,
        SampledRequestsEnabled: true,
      },
      Scope: &quot;CLOUDFRONT&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebACLCloudFront"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"WAFv2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Capacity</span>: <span class="hljs-number">0</span>,
      <span class="hljs-title class_">DefaultAction</span>: {
        <span class="hljs-title class_">Allow</span>: {},
      },
      <span class="hljs-title class_">ManagedByFirewallManager</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"webacl-cloudfront"</span>,
      <span class="hljs-title class_">Rules</span>: [],
      <span class="hljs-title class_">VisibilityConfig</span>: {
        <span class="hljs-title class_">CloudWatchMetricsEnabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">MetricName</span>: <span class="hljs-string">"webacl-cloudfront"</span>,
        <span class="hljs-title class_">SampledRequestsEnabled</span>: <span class="hljs-literal">true</span>,
      },
      <span class="hljs-title class_">Scope</span>: <span class="hljs-string">"CLOUDFRONT"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-cloudfront">WebACL with CloudFront</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudFront/Distribution.md">CloudFront Distribution</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-wafv2/interfaces/createwebaclcommandinput.html">CreateWebACLCommandInput</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t WAFv2::WebACLCloudFront
" style="position: relative;">gc l -t WAFv2::WebACLCloudFront
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACLCloudFront from aws                                        │
├───────────────────────────────────────────────────────────────────────────┤
│ name: webacl-cloudfront                                                   │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ARN: arn:aws:wafv2:us-east-1:840541460064:global/webacl/webacl-cloudfr… │
│   Capacity: 0                                                             │
│   DefaultAction:                                                          │
│     Allow:                                                                │
│   Description:                                                            │
│   Id: cdb1455e-bcea-4787-9cf9-a982c6f2c08b                                │
│   LabelNamespace: awswaf:840541460064:webacl:webacl-cloudfront:           │
│   ManagedByFirewallManager: false                                         │
│   Name: webacl-cloudfront                                                 │
│   Rules: []                                                               │
│   VisibilityConfig:                                                       │
│     CloudWatchMetricsEnabled: true                                        │
│     MetricName: webacl-cloudfront                                         │
│     SampledRequestsEnabled: true                                          │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: wafv2-cloudfront                                             │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: webacl-cloudfront                                            │
│   Scope: CLOUDFRONT                                                       │
│   LockToken: a6055400-250f-4b6d-991e-309ee5e44714                         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├─────────────────────────┬────────────────────────────────────────────────┤
│ WAFv2::WebACLCloudFront │ webacl-cloudfront                              │
└─────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t WAFv2::WebACLCloudFront&quot; executed in 5s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACLCloudFront from aws                                        │
├───────────────────────────────────────────────────────────────────────────┤
│ name: webacl-cloudfront                                                   │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ARN: arn:aws:wafv2:us-east-1:840541460064:global/webacl/webacl-cloudfr… │
│   Capacity: 0                                                             │
│   DefaultAction:                                                          │
│     Allow:                                                                │
│   Description:                                                            │
│   Id: cdb1455e-bcea-4787-9cf9-a982c6f2c08b                                │
│   LabelNamespace: awswaf:840541460064:webacl:webacl-cloudfront:           │
│   ManagedByFirewallManager: false                                         │
│   Name: webacl-cloudfront                                                 │
│   Rules: []                                                               │
│   VisibilityConfig:                                                       │
│     CloudWatchMetricsEnabled: true                                        │
│     MetricName: webacl-cloudfront                                         │
│     SampledRequestsEnabled: true                                          │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: wafv2-cloudfront                                             │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: webacl-cloudfront                                            │
│   Scope: CLOUDFRONT                                                       │
│   LockToken: a6055400-250f-4b6d-991e-309ee5e44714                         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├─────────────────────────┬────────────────────────────────────────────────┤
│ WAFv2::WebACLCloudFront │ webacl-cloudfront                              │
└─────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t WAFv2::WebACLCloudFront" executed in 5s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
