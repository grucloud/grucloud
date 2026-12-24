// docs/Providers/AWS/resources/Route53RecoveryReadiness/Cell.md
var frontmatter = {
	"id": "Cell",
	"title": "Cell"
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
var contentHtml = `<h1 id="cell">Cell</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/dashboard">Route53 Recovery Readiness Cell</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cell&quot;,
    group: &quot;Route53RecoveryReadiness&quot;,
    properties: ({}) => ({
      CellName: &quot;my-recoverygroup-cell1&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cell"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryReadiness"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CellName</span>: <span class="hljs-string">"my-recoverygroup-cell1"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53RecoveryReadiness/route53-recovery-readiness">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-readiness/interfaces/createcellcommandinput.html">CreateCellCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./RecoveryGroup.md">RecoveryGroup</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryReadiness::Cell</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryReadiness::Cell
" style="position: relative;">gc list -t Route53RecoveryReadiness::Cell
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryReadiness::Cell from aws                                           │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup-cell1                                                        │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   CellArn: arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-… │
│   CellName: my-recoverygroup-cell1                                                  │
│   Cells: []                                                                         │
│   ParentReadinessScopes:                                                            │
│     - &quot;arn:aws:route53-recovery-readiness::840541460064:recovery-group/my-recovery… │
│   Tags:                                                                             │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup-cell2                                                        │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   CellArn: arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-… │
│   CellName: my-recoverygroup-cell2                                                  │
│   Cells: []                                                                         │
│   ParentReadinessScopes:                                                            │
│     - &quot;arn:aws:route53-recovery-readiness::840541460064:recovery-group/my-recovery… │
│   Tags:                                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────────────┬───────────────────────────────────────────────────┤
│ Route53RecoveryReadiness::Cell │ my-recoverygroup-cell1                            │
│                                │ my-recoverygroup-cell2                            │
└────────────────────────────────┴───────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryReadiness::Cell&quot; executed in 5s, 116 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryReadiness::Cell from aws                                           │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup-cell1                                                        │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   CellArn: arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-… │
│   CellName: my-recoverygroup-cell1                                                  │
│   Cells: []                                                                         │
│   ParentReadinessScopes:                                                            │
│     - "arn:aws:route53-recovery-readiness::840541460064:recovery-group/my-recovery… │
│   Tags:                                                                             │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup-cell2                                                        │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   CellArn: arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-… │
│   CellName: my-recoverygroup-cell2                                                  │
│   Cells: []                                                                         │
│   ParentReadinessScopes:                                                            │
│     - "arn:aws:route53-recovery-readiness::840541460064:recovery-group/my-recovery… │
│   Tags:                                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────────────┬───────────────────────────────────────────────────┤
│ Route53RecoveryReadiness::Cell │ my-recoverygroup-cell1                            │
│                                │ my-recoverygroup-cell2                            │
└────────────────────────────────┴───────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc list -t Route53RecoveryReadiness::Cell" executed in 5s, 116 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
