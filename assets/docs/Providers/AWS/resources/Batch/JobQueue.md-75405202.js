// docs/Providers/AWS/resources/Batch/JobQueue.md
var frontmatter = {
	"id": "JobQueue",
	"title": "Job Queue"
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
var contentHtml = `<h1 id="job-queue">Job Queue</h1>
<p>Manages a <a href="https://console.aws.amazon.com/batch/home#queues">Batch Job Queue</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;JobQueue&quot;,
    group: &quot;Batch&quot;,
    properties: ({ getId }) => ({
      computeEnvironmentOrder: [
        {
          computeEnvironment: \`\${getId({
            type: &quot;ComputeEnvironment&quot;,
            group: &quot;Batch&quot;,
            name: &quot;compute-environment&quot;,
          })}\`,
          order: 1,
        },
      ],
      jobQueueName: &quot;my-job-queue&quot;,
      priority: 1,
    }),
    dependencies: ({}) => ({
      computeEnvironments: [&quot;compute-environment&quot;],
      schedulingPolicy: &quot;my-scheduling-policy&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"JobQueue"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Batch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-attr">computeEnvironmentOrder</span>: [
        {
          <span class="hljs-attr">computeEnvironment</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"ComputeEnvironment"</span>,
            group: <span class="hljs-string">"Batch"</span>,
            name: <span class="hljs-string">"compute-environment"</span>,
          })}</span>\`</span>,
          <span class="hljs-attr">order</span>: <span class="hljs-number">1</span>,
        },
      ],
      <span class="hljs-attr">jobQueueName</span>: <span class="hljs-string">"my-job-queue"</span>,
      <span class="hljs-attr">priority</span>: <span class="hljs-number">1</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">computeEnvironments</span>: [<span class="hljs-string">"compute-environment"</span>],
      <span class="hljs-attr">schedulingPolicy</span>: <span class="hljs-string">"my-scheduling-policy"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-batch/interfaces/createjobqueuecommandinput.html">CreateJobQueueCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="./SchedulingPolicy.md">Batch Scheduling Policy</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Batch/batch-simple">batch simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Batch::JobQueue
" style="position: relative;">gc l -t Batch::JobQueue
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::JobQueue from aws                                                 │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-job-queue                                                         │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   computeEnvironmentOrder:                                                 │
│     - computeEnvironment: arn:aws:batch:us-east-1:840541460064:compute-en… │
│       order: 1                                                             │
│   jobQueueArn: arn:aws:batch:us-east-1:840541460064:job-queue/my-job-queue │
│   jobQueueName: my-job-queue                                               │
│   priority: 1                                                              │
│   schedulingPolicyArn: arn:aws:batch:us-east-1:840541460064:scheduling-po… │
│   state: ENABLED                                                           │
│   status: VALID                                                            │
│   statusReason: JobQueue Healthy                                           │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: my-job-queue                                                     │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────┬─────────────────────────────────────────────────────────┤
│ Batch::JobQueue │ my-job-queue                                            │
└─────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Batch::JobQueue&quot; executed in 2s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::JobQueue from aws                                                 │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-job-queue                                                         │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   computeEnvironmentOrder:                                                 │
│     - computeEnvironment: arn:aws:batch:us-east-1:840541460064:compute-en… │
│       order: 1                                                             │
│   jobQueueArn: arn:aws:batch:us-east-1:840541460064:job-queue/my-job-queue │
│   jobQueueName: my-job-queue                                               │
│   priority: 1                                                              │
│   schedulingPolicyArn: arn:aws:batch:us-east-1:840541460064:scheduling-po… │
│   state: ENABLED                                                           │
│   status: VALID                                                            │
│   statusReason: JobQueue Healthy                                           │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: my-job-queue                                                     │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────┬─────────────────────────────────────────────────────────┤
│ Batch::JobQueue │ my-job-queue                                            │
└─────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Batch::JobQueue" executed in 2s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
