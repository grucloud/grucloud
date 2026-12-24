// docs/Providers/AWS/resources/Glue/Job.md
var frontmatter = {
	"id": "Job",
	"title": "Job"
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
var contentHtml = `<h1 id="job">Job</h1>
<p>Manages an <a href="https://console.aws.amazon.com/gluestudio/home?#/jobs">Glue Job</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Job&quot;,
    group: &quot;Glue&quot;,
    properties: ({}) => ({
      Command: {
        Name: &quot;glueetl&quot;,
        PythonVersion: &quot;3&quot;,
        ScriptLocation:
          &quot;s3://sample-bucket-glue-scripts-terraform-840541460064/glue_script.py&quot;,
      },
      DefaultArguments: {
        &quot;--TempDir&quot;:
          &quot;s3://sample-bucket-glue-scripts-terraform-840541460064/tmp/&quot;,
        &quot;--job-bookmark-option&quot;: &quot;job-bookmark-disable&quot;,
        &quot;--job-language&quot;: &quot;python&quot;,
      },
      Description: &quot;AWS Glue Job terraform example&quot;,
      ExecutionProperty: {
        MaxConcurrentRuns: 5,
      },
      GlueVersion: &quot;3.0&quot;,
      MaxRetries: 0,
      Name: &quot;sample-glue-job-terraform&quot;,
      NumberOfWorkers: 2,
      Timeout: 2880,
      WorkerType: &quot;G.1X&quot;,
    }),
    dependencies: ({}) => ({
      role: &quot;sample-glue-role&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Job"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Glue"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Command</span>: {
        <span class="hljs-title class_">Name</span>: <span class="hljs-string">"glueetl"</span>,
        <span class="hljs-title class_">PythonVersion</span>: <span class="hljs-string">"3"</span>,
        <span class="hljs-title class_">ScriptLocation</span>:
          <span class="hljs-string">"s3://sample-bucket-glue-scripts-terraform-840541460064/glue_script.py"</span>,
      },
      <span class="hljs-title class_">DefaultArguments</span>: {
        <span class="hljs-string">"--TempDir"</span>:
          <span class="hljs-string">"s3://sample-bucket-glue-scripts-terraform-840541460064/tmp/"</span>,
        <span class="hljs-string">"--job-bookmark-option"</span>: <span class="hljs-string">"job-bookmark-disable"</span>,
        <span class="hljs-string">"--job-language"</span>: <span class="hljs-string">"python"</span>,
      },
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"AWS Glue Job terraform example"</span>,
      <span class="hljs-title class_">ExecutionProperty</span>: {
        <span class="hljs-title class_">MaxConcurrentRuns</span>: <span class="hljs-number">5</span>,
      },
      <span class="hljs-title class_">GlueVersion</span>: <span class="hljs-string">"3.0"</span>,
      <span class="hljs-title class_">MaxRetries</span>: <span class="hljs-number">0</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"sample-glue-job-terraform"</span>,
      <span class="hljs-title class_">NumberOfWorkers</span>: <span class="hljs-number">2</span>,
      <span class="hljs-title class_">Timeout</span>: <span class="hljs-number">2880</span>,
      <span class="hljs-title class_">WorkerType</span>: <span class="hljs-string">"G.1X"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"sample-glue-role"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest//clients/client-glue/interfaces/createjobcommandinput.html">CreateJobCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-glue">Step function invoking a Glue job</a></li>
</ul>
<h2 id="list">List</h2>
<p>The jobs can be filtered with the <em>Job</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Job
" style="position: relative;">gc l -t Job
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Glue::Job from aws                                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: sample-glue-job-terraform                                              │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   AllocatedCapacity: 2                                                       │
│   Command:                                                                   │
│     Name: glueetl                                                            │
│     PythonVersion: 3                                                         │
│     ScriptLocation: s3://sample-bucket-glue-scripts-terraform-840541460064/… │
│   CreatedOn: 2022-07-13T10:22:38.257Z                                        │
│   DefaultArguments:                                                          │
│     --TempDir: s3://sample-bucket-glue-scripts-terraform-840541460064/tmp/   │
│     --job-bookmark-option: job-bookmark-disable                              │
│     --job-language: python                                                   │
│   Description: AWS Glue Job terraform example                                │
│   ExecutionProperty:                                                         │
│     MaxConcurrentRuns: 5                                                     │
│   GlueVersion: 3.0                                                           │
│   LastModifiedOn: 2022-07-13T10:22:38.257Z                                   │
│   MaxCapacity: 2                                                             │
│   MaxRetries: 0                                                              │
│   Name: sample-glue-job-terraform                                            │
│   NumberOfWorkers: 2                                                         │
│   Role: arn:aws:iam::840541460064:role/sample-glue-role                      │
│   Timeout: 2880                                                              │
│   WorkerType: G.1X                                                           │
│   Tags:                                                                      │
│     Name: sample-glue-job-terraform                                          │
│     gc-created-by-provider: aws                                              │
│     gc-managed-by: grucloud                                                  │
│     gc-project-name: sfn-glue                                                │
│     gc-stage: dev                                                            │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────┬─────────────────────────────────────────────────────────────────┤
│ Glue::Job │ sample-glue-job-terraform                                       │
└───────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Job&quot; executed in 5s, 121 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Glue::Job from aws                                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: sample-glue-job-terraform                                              │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   AllocatedCapacity: 2                                                       │
│   Command:                                                                   │
│     Name: glueetl                                                            │
│     PythonVersion: 3                                                         │
│     ScriptLocation: s3://sample-bucket-glue-scripts-terraform-840541460064/… │
│   CreatedOn: 2022-07-13T10:22:38.257Z                                        │
│   DefaultArguments:                                                          │
│     --TempDir: s3://sample-bucket-glue-scripts-terraform-840541460064/tmp/   │
│     --job-bookmark-option: job-bookmark-disable                              │
│     --job-language: python                                                   │
│   Description: AWS Glue Job terraform example                                │
│   ExecutionProperty:                                                         │
│     MaxConcurrentRuns: 5                                                     │
│   GlueVersion: 3.0                                                           │
│   LastModifiedOn: 2022-07-13T10:22:38.257Z                                   │
│   MaxCapacity: 2                                                             │
│   MaxRetries: 0                                                              │
│   Name: sample-glue-job-terraform                                            │
│   NumberOfWorkers: 2                                                         │
│   Role: arn:aws:iam::840541460064:role/sample-glue-role                      │
│   Timeout: 2880                                                              │
│   WorkerType: G.1X                                                           │
│   Tags:                                                                      │
│     Name: sample-glue-job-terraform                                          │
│     gc-created-by-provider: aws                                              │
│     gc-managed-by: grucloud                                                  │
│     gc-project-name: sfn-glue                                                │
│     gc-stage: dev                                                            │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────┬─────────────────────────────────────────────────────────────────┤
│ Glue::Job │ sample-glue-job-terraform                                       │
└───────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Job" executed in 5s, 121 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
