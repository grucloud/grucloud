// docs/Providers/AWS/resources/Route53RecoveryReadiness/RecoveryGroup.md
var frontmatter = {
	"id": "RecoveryGroup",
	"title": "Recovery Group"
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
var contentHtml = `<h1 id="recovery-group">Recovery Group</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/readiness/home">Route53 Recovery Readiness Recovery Group</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RecoveryGroup&quot;,
    group: &quot;Route53RecoveryReadiness&quot;,
    properties: ({}) => ({
      RecoveryGroupName: &quot;my-recoverygroup&quot;,
    }),
    dependencies: ({}) => ({
      cells: [&quot;my-recoverygroup-cell1&quot;, &quot;my-recoverygroup-cell2&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RecoveryGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryReadiness"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RecoveryGroupName</span>: <span class="hljs-string">"my-recoverygroup"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">cells</span>: [<span class="hljs-string">"my-recoverygroup-cell1"</span>, <span class="hljs-string">"my-recoverygroup-cell2"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-readiness/interfaces/createrecoverygroupcommandinput.html">CreateRecoveryGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Cell.md">Cell</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryReadiness::RecoveryGroup</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryReadiness::RecoveryGroup
" style="position: relative;">gc list -t Route53RecoveryReadiness::RecoveryGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::RecoveryGroup from aws                                  │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup                                                              │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   Cells:                                                                            │
│     - &quot;arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-cell… │
│     - &quot;arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-cell… │
│   RecoveryGroupArn: arn:aws:route53-recovery-readiness::840541460064:recovery-grou… │
│   RecoveryGroupName: my-recoverygroup                                               │
│   Tags:                                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├─────────────────────────────────────────┬──────────────────────────────────────────┤
│ Route53RecoveryReadiness::RecoveryGroup │ my-recoverygroup                         │
└─────────────────────────────────────────┴──────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryReadiness::RecoveryGroup&quot; executed in 4s, 109 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::RecoveryGroup from aws                                  │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-recoverygroup                                                              │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   Cells:                                                                            │
│     - "arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-cell… │
│     - "arn:aws:route53-recovery-readiness::840541460064:cell/my-recoverygroup-cell… │
│   RecoveryGroupArn: arn:aws:route53-recovery-readiness::840541460064:recovery-grou… │
│   RecoveryGroupName: my-recoverygroup                                               │
│   Tags:                                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├─────────────────────────────────────────┬──────────────────────────────────────────┤
│ Route53RecoveryReadiness::RecoveryGroup │ my-recoverygroup                         │
└─────────────────────────────────────────┴──────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53RecoveryReadiness::RecoveryGroup" executed in 4s, 109 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
