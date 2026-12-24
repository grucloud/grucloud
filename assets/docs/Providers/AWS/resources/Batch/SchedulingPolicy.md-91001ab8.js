// docs/Providers/AWS/resources/Batch/SchedulingPolicy.md
var frontmatter = {
	"id": "SchedulingPolicy",
	"title": "Scheduling Policy"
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="scheduling-policy">Scheduling Policy</h1>
<p>Manages a <a href="https://console.aws.amazon.com/batch/home#schedulingPolicies">Batch Scheduling Policy</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SchedulingPolicy&quot;,
    group: &quot;Batch&quot;,
    properties: ({}) => ({
      fairsharePolicy: {
        computeReservation: 0,
        shareDecaySeconds: 0,
        shareDistribution: [],
      },
      name: &quot;my-scheduling-policy&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SchedulingPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Batch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">fairsharePolicy</span>: {
        <span class="hljs-attr">computeReservation</span>: <span class="hljs-number">0</span>,
        <span class="hljs-attr">shareDecaySeconds</span>: <span class="hljs-number">0</span>,
        <span class="hljs-attr">shareDistribution</span>: [],
      },
      <span class="hljs-attr">name</span>: <span class="hljs-string">"my-scheduling-policy"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-batch/interfaces/createschedulingpolicycommandinput.html">CreateSchedulingPolicyCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./JobQueue.md">Batch Job Queue</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Batch/batch-simple">batch simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Batch::SchedulingPolicy
" style="position: relative;">gc l -t Batch::SchedulingPolicy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::SchedulingPolicy from aws                                         │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-scheduling-policy                                                 │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   arn: arn:aws:batch:us-east-1:840541460064:scheduling-policy/my-scheduli… │
│   fairsharePolicy:                                                         │
│     computeReservation: 0                                                  │
│     shareDecaySeconds: 0                                                   │
│     shareDistribution: []                                                  │
│   name: my-scheduling-policy                                               │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: my-scheduling-policy                                             │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────────────┬─────────────────────────────────────────────────┤
│ Batch::SchedulingPolicy │ my-scheduling-policy                            │
└─────────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Batch::SchedulingPolicy&quot; executed in 2s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::SchedulingPolicy from aws                                         │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-scheduling-policy                                                 │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   arn: arn:aws:batch:us-east-1:840541460064:scheduling-policy/my-scheduli… │
│   fairsharePolicy:                                                         │
│     computeReservation: 0                                                  │
│     shareDecaySeconds: 0                                                   │
│     shareDistribution: []                                                  │
│   name: my-scheduling-policy                                               │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: my-scheduling-policy                                             │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────────────┬─────────────────────────────────────────────────┤
│ Batch::SchedulingPolicy │ my-scheduling-policy                            │
└─────────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Batch::SchedulingPolicy" executed in 2s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
