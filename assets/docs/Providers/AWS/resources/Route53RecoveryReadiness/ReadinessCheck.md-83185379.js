// docs/Providers/AWS/resources/Route53RecoveryReadiness/ReadinessCheck.md
var frontmatter = {
	"id": "ReadinessCheck",
	"title": "Readiness Check"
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
var contentHtml = `<h1 id="readiness-check">Readiness Check</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/readiness/home">Route53 Recovery Readiness Recovery Group</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53RecoveryReadiness/route53-recovery-readiness">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-readiness/interfaces/createreadinesscheckcommandinput.html">CreateReadinessCheckCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./ResourceSet.md">Resource Set</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryReadiness::ReadinessCheck</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryReadiness::ReadinessCheck
" style="position: relative;">gc list -t Route53RecoveryReadiness::ReadinessCheck
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::ReadinessCheck from aws                             │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb                                                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ReadinessCheckArn: arn:aws:route53-recovery-readiness::840541460064:readines… │
│   ReadinessCheckName: dynamodb                                                  │
│   ResourceSet: dynamodb                                                         │
│   Tags:                                                                         │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├──────────────────────────────────────────┬─────────────────────────────────────┤
│ Route53RecoveryReadiness::ReadinessCheck │ dynamodb                            │
└──────────────────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryReadiness::ReadinessCheck&quot; executed in 5s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryReadiness::ReadinessCheck from aws                             │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb                                                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ReadinessCheckArn: arn:aws:route53-recovery-readiness::840541460064:readines… │
│   ReadinessCheckName: dynamodb                                                  │
│   ResourceSet: dynamodb                                                         │
│   Tags:                                                                         │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├──────────────────────────────────────────┬─────────────────────────────────────┤
│ Route53RecoveryReadiness::ReadinessCheck │ dynamodb                            │
└──────────────────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53RecoveryReadiness::ReadinessCheck" executed in 5s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
