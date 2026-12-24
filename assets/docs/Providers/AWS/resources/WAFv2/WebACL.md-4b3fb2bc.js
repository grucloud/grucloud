// docs/Providers/AWS/resources/WAFv2/WebACL.md
var frontmatter = {
	"id": "WebACL",
	"title": "WebACL"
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
var contentHtml = `<h1 id="web-acl">WebACL</h1>
<p>Manage a <a href="https://console.aws.amazon.com/wafv2/homev2/web-acls">WAFv2 WebACL</a>.</p>
<h2 id="example">Example</h2>
<p>Create a WebACL:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebACL&quot;,
    group: &quot;WAFv2&quot;,
    properties: ({}) => ({
      Capacity: 1,
      DefaultAction: {
        Allow: {},
      },
      ManagedByFirewallManager: false,
      Name: &quot;my-waf&quot;,
      Rules: [
        {
          Action: {
            Block: {},
          },
          Name: &quot;russia&quot;,
          Priority: 0,
          Statement: {
            GeoMatchStatement: {
              CountryCodes: [&quot;RU&quot;],
            },
          },
          VisibilityConfig: {
            CloudWatchMetricsEnabled: true,
            MetricName: &quot;russia&quot;,
            SampledRequestsEnabled: true,
          },
        },
      ],
      VisibilityConfig: {
        CloudWatchMetricsEnabled: true,
        MetricName: &quot;my-waf&quot;,
        SampledRequestsEnabled: true,
      },
      Scope: &quot;REGIONAL&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebACL"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"WAFv2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Capacity</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">DefaultAction</span>: {
        <span class="hljs-title class_">Allow</span>: {},
      },
      <span class="hljs-title class_">ManagedByFirewallManager</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-waf"</span>,
      <span class="hljs-title class_">Rules</span>: [
        {
          <span class="hljs-title class_">Action</span>: {
            <span class="hljs-title class_">Block</span>: {},
          },
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"russia"</span>,
          <span class="hljs-title class_">Priority</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Statement</span>: {
            <span class="hljs-title class_">GeoMatchStatement</span>: {
              <span class="hljs-title class_">CountryCodes</span>: [<span class="hljs-string">"RU"</span>],
            },
          },
          <span class="hljs-title class_">VisibilityConfig</span>: {
            <span class="hljs-title class_">CloudWatchMetricsEnabled</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-title class_">MetricName</span>: <span class="hljs-string">"russia"</span>,
            <span class="hljs-title class_">SampledRequestsEnabled</span>: <span class="hljs-literal">true</span>,
          },
        },
      ],
      <span class="hljs-title class_">VisibilityConfig</span>: {
        <span class="hljs-title class_">CloudWatchMetricsEnabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">MetricName</span>: <span class="hljs-string">"my-waf"</span>,
        <span class="hljs-title class_">SampledRequestsEnabled</span>: <span class="hljs-literal">true</span>,
      },
      <span class="hljs-title class_">Scope</span>: <span class="hljs-string">"REGIONAL"</span>,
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
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./WebACLAssociation.md">WebACLAssociation</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-wafv2/interfaces/createwebaclcommandinput.html">CreateWebACLCommandInput</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t WAFv2::WebACL
" style="position: relative;">gc l -t WAFv2::WebACL
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACL from aws                                                                  │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-webacl                                                                           │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   ARN: arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58abea-cbb3-47b6… │
│   Capacity: 1                                                                             │
│   DefaultAction:                                                                          │
│     Allow:                                                                                │
│   Description:                                                                            │
│   Id: 3d58abea-cbb3-47b6-8619-b413c133561f                                                │
│   LabelNamespace: awswaf:840541460064:webacl:my-webacl:                                   │
│   ManagedByFirewallManager: false                                                         │
│   Name: my-webacl                                                                         │
│   Rules:                                                                                  │
│     - Action:                                                                             │
│         Block:                                                                            │
│       Name: russia                                                                        │
│       Priority: 0                                                                         │
│       Statement:                                                                          │
│         GeoMatchStatement:                                                                │
│           CountryCodes:                                                                   │
│             - &quot;RU&quot;                                                                        │
│       VisibilityConfig:                                                                   │
│         CloudWatchMetricsEnabled: true                                                    │
│         MetricName: russia                                                                │
│         SampledRequestsEnabled: true                                                      │
│   VisibilityConfig:                                                                       │
│     CloudWatchMetricsEnabled: true                                                        │
│     MetricName: my-webacl                                                                 │
│     SampledRequestsEnabled: true                                                          │
│   Tags:                                                                                   │
│     - Key: gc-created-by-provider                                                         │
│       Value: aws                                                                          │
│     - Key: gc-managed-by                                                                  │
│       Value: grucloud                                                                     │
│     - Key: gc-project-name                                                                │
│       Value: wafv2-apigateway-rest                                                        │
│     - Key: gc-stage                                                                       │
│       Value: dev                                                                          │
│     - Key: Name                                                                           │
│       Value: my-webacl                                                                    │
│   Scope: REGIONAL                                                                         │
│   LockToken: 946d0498-82aa-459c-b6a4-7ea528c7273b                                         │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├───────────────┬──────────────────────────────────────────────────────────────────────────┤
│ WAFv2::WebACL │ my-webacl                                                                │
└───────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t WAFv2::WebACL&quot; executed in 5s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 WAFv2::WebACL from aws                                                                  │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-webacl                                                                           │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   ARN: arn:aws:wafv2:us-east-1:840541460064:regional/webacl/my-webacl/3d58abea-cbb3-47b6… │
│   Capacity: 1                                                                             │
│   DefaultAction:                                                                          │
│     Allow:                                                                                │
│   Description:                                                                            │
│   Id: 3d58abea-cbb3-47b6-8619-b413c133561f                                                │
│   LabelNamespace: awswaf:840541460064:webacl:my-webacl:                                   │
│   ManagedByFirewallManager: false                                                         │
│   Name: my-webacl                                                                         │
│   Rules:                                                                                  │
│     - Action:                                                                             │
│         Block:                                                                            │
│       Name: russia                                                                        │
│       Priority: 0                                                                         │
│       Statement:                                                                          │
│         GeoMatchStatement:                                                                │
│           CountryCodes:                                                                   │
│             - "RU"                                                                        │
│       VisibilityConfig:                                                                   │
│         CloudWatchMetricsEnabled: true                                                    │
│         MetricName: russia                                                                │
│         SampledRequestsEnabled: true                                                      │
│   VisibilityConfig:                                                                       │
│     CloudWatchMetricsEnabled: true                                                        │
│     MetricName: my-webacl                                                                 │
│     SampledRequestsEnabled: true                                                          │
│   Tags:                                                                                   │
│     - Key: gc-created-by-provider                                                         │
│       Value: aws                                                                          │
│     - Key: gc-managed-by                                                                  │
│       Value: grucloud                                                                     │
│     - Key: gc-project-name                                                                │
│       Value: wafv2-apigateway-rest                                                        │
│     - Key: gc-stage                                                                       │
│       Value: dev                                                                          │
│     - Key: Name                                                                           │
│       Value: my-webacl                                                                    │
│   Scope: REGIONAL                                                                         │
│   LockToken: 946d0498-82aa-459c-b6a4-7ea528c7273b                                         │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├───────────────┬──────────────────────────────────────────────────────────────────────────┤
│ WAFv2::WebACL │ my-webacl                                                                │
└───────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t WAFv2::WebACL" executed in 5s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
