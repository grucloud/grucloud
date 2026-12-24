// docs/Providers/AWS/resources/Route53RecoveryControlConfig/Cluster.md
var frontmatter = {
	"id": "Cluster",
	"title": "Cluster"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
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
var contentHtml = `<h1 id="cluster">Cluster</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/recovery-control/clusters">Route53 Recovery Control Config Cluster</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cluster&quot;,
    group: &quot;Route53RecoveryControlConfig&quot;,
    properties: ({}) => ({
      ClusterName: &quot;cluster&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClusterName</span>: <span class="hljs-string">"cluster"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53RecoveryControlConfig/route53-recovery-control-config">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-control-config/interfaces/createclustercommandinput.html">CreateClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ControlPanel.md">Control Panel</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryControlConfig::Cluster</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryControlConfig::Cluster
" style="position: relative;">gc list -t Route53RecoveryControlConfig::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryControlConfig::Cluster from aws                          │
├───────────────────────────────────────────────────────────────────────────┤
│ name: cluster                                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ClusterName: cluster                                                    │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ClusterEndpoints:                                                       │
│     - Endpoint: https://d0c9a257.route53-recovery-cluster.us-east-1.amaz… │
│       Region: us-east-1                                                   │
│     - Endpoint: https://ad904966.route53-recovery-cluster.ap-northeast-1… │
│       Region: ap-northeast-1                                              │
│     - Endpoint: https://c38f3392.route53-recovery-cluster.eu-west-1.amaz… │
│       Region: eu-west-1                                                   │
│     - Endpoint: https://a590916a.route53-recovery-cluster.ap-southeast-2… │
│       Region: ap-southeast-2                                              │
│     - Endpoint: https://8b3244b0.route53-recovery-cluster.us-west-2.amaz… │
│       Region: us-west-2                                                   │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: cluster                                                         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────────────────────────┬──────────────────────────────────┤
│ Route53RecoveryControlConfig::Cluster │ cluster                          │
└───────────────────────────────────────┴──────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryControlConfig::Cluster&quot; executed in 5s, 114 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryControlConfig::Cluster from aws                          │
├───────────────────────────────────────────────────────────────────────────┤
│ name: cluster                                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ClusterName: cluster                                                    │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ClusterEndpoints:                                                       │
│     - Endpoint: https://d0c9a257.route53-recovery-cluster.us-east-1.amaz… │
│       Region: us-east-1                                                   │
│     - Endpoint: https://ad904966.route53-recovery-cluster.ap-northeast-1… │
│       Region: ap-northeast-1                                              │
│     - Endpoint: https://c38f3392.route53-recovery-cluster.eu-west-1.amaz… │
│       Region: eu-west-1                                                   │
│     - Endpoint: https://a590916a.route53-recovery-cluster.ap-southeast-2… │
│       Region: ap-southeast-2                                              │
│     - Endpoint: https://8b3244b0.route53-recovery-cluster.us-west-2.amaz… │
│       Region: us-west-2                                                   │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: cluster                                                         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────────────────────────┬──────────────────────────────────┤
│ Route53RecoveryControlConfig::Cluster │ cluster                          │
└───────────────────────────────────────┴──────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53RecoveryControlConfig::Cluster" executed in 5s, 114 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
