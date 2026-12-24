// docs/Providers/AWS/resources/Batch/JobDefinition.md
var frontmatter = {
	"id": "JobDefinition",
	"title": "Job Definition"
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
var contentHtml = `<h1 id="job-definition">Job Definition</h1>
<p>Manages a <a href="https://console.aws.amazon.com/batch/home#job-definition">Batch Job Definition</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;JobDefinition&quot;,
    group: &quot;Batch&quot;,
    properties: ({}) => ({
      containerProperties: {
        command: [&quot;echo&quot;, &quot;hello grucloud&quot;],
        fargatePlatformConfiguration: {
          platformVersion: &quot;1.4.0&quot;,
        },
        image: &quot;public.ecr.aws/amazonlinux/amazonlinux:latest&quot;,
        resourceRequirements: [
          {
            type: &quot;VCPU&quot;,
            value: &quot;1&quot;,
          },
          {
            type: &quot;MEMORY&quot;,
            value: &quot;2048&quot;,
          },
        ],
      },
      jobDefinitionName: &quot;job-definition&quot;,
      platformCapabilities: [&quot;FARGATE&quot;],
      type: &quot;container&quot;,
    }),
    dependencies: ({}) => ({
      roleExecution: &quot;role-execution-batch&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"JobDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Batch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">containerProperties</span>: {
        <span class="hljs-attr">command</span>: [<span class="hljs-string">"echo"</span>, <span class="hljs-string">"hello grucloud"</span>],
        <span class="hljs-attr">fargatePlatformConfiguration</span>: {
          <span class="hljs-attr">platformVersion</span>: <span class="hljs-string">"1.4.0"</span>,
        },
        <span class="hljs-attr">image</span>: <span class="hljs-string">"public.ecr.aws/amazonlinux/amazonlinux:latest"</span>,
        <span class="hljs-attr">resourceRequirements</span>: [
          {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"VCPU"</span>,
            <span class="hljs-attr">value</span>: <span class="hljs-string">"1"</span>,
          },
          {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"MEMORY"</span>,
            <span class="hljs-attr">value</span>: <span class="hljs-string">"2048"</span>,
          },
        ],
      },
      <span class="hljs-attr">jobDefinitionName</span>: <span class="hljs-string">"job-definition"</span>,
      <span class="hljs-attr">platformCapabilities</span>: [<span class="hljs-string">"FARGATE"</span>],
      <span class="hljs-attr">type</span>: <span class="hljs-string">"container"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">roleExecution</span>: <span class="hljs-string">"role-execution-batch"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-batch/interfaces/registerjobdefinitioncommandinput.html">RegisterJobDefinitionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EFS/FileSystem.md">EFS FileSystem</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Batch/batch-simple">batch simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Batch::JobDefinition
" style="position: relative;">gc l -t Batch::JobDefinition
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 6 Batch::JobDefinition from aws                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: job-definition                                                       │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   containerProperties:                                                     │
│     command:                                                               │
│       - &quot;echo&quot;                                                             │
│       - &quot;hello grucloud&quot;                                                   │
│     executionRoleArn: arn:aws:iam::840541460064:role/role-execution-batch  │
│     fargatePlatformConfiguration:                                          │
│       platformVersion: 1.4.0                                               │
│     image: public.ecr.aws/amazonlinux/amazonlinux:latest                   │
│     networkConfiguration:                                                  │
│       assignPublicIp: DISABLED                                             │
│     resourceRequirements:                                                  │
│       - type: VCPU                                                         │
│         value: 1                                                           │
│       - type: MEMORY                                                       │
│         value: 2048                                                        │
│   jobDefinitionArn: arn:aws:batch:us-east-1:840541460064:job-definition/j… │
│   jobDefinitionName: job-definition                                        │
│   platformCapabilities:                                                    │
│     - &quot;FARGATE&quot;                                                            │
│   propagateTags: false                                                     │
│   revision: 6                                                              │
│   status: INACTIVE                                                         │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: job-definition                                                   │
│   type: container                                                          │
│   latest: true                                                             │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: job-definition::1                                                    │
│ managedByUs: NO                                                            │
│ live:                                                                      │
│   containerProperties:                                                     │
│     command:                                                               │
│       - &quot;echo&quot;                                                             │
│       - &quot;hello world&quot;                                                      │
│     executionRoleArn: arn:aws:iam::840541460064:role/role-execution-batch  │
│     fargatePlatformConfiguration:                                          │
│       platformVersion: 1.4.0                                               │
│     image: public.ecr.aws/amazonlinux/amazonlinux:latest                   │
│     networkConfiguration:                                                  │
│       assignPublicIp: DISABLED                                             │
│     resourceRequirements:                                                  │
│       - type: VCPU                                                         │
│         value: 1                                                           │
│       - type: MEMORY                                                       │
│         value: 2048                                                        │
│   jobDefinitionArn: arn:aws:batch:us-east-1:840541460064:job-definition/j… │
│   jobDefinitionName: job-definition                                        │
│   platformCapabilities:                                                    │
│     - &quot;FARGATE&quot;                                                            │
│   propagateTags: false                                                     │
│   revision: 1                                                              │
│   status: INACTIVE                                                         │
│   tags:                                                                    │
│   type: container                                                          │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────┬────────────────────────────────────────────────────┤
│ Batch::JobDefinition │ job-definition                                     │
│                      │ job-definition::1                                  │
│                      │ job-definition::2                                  │
│                      │ job-definition::3                                  │
│                      │ job-definition::4                                  │
│                      │ job-definition::5                                  │
└──────────────────────┴────────────────────────────────────────────────────┘
6 resources, 1 type, 1 provider
Command &quot;gc l -t Batch::JobDefinition&quot; executed in 2s, 101 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 6 Batch::JobDefinition from aws                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: job-definition                                                       │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   containerProperties:                                                     │
│     command:                                                               │
│       - "echo"                                                             │
│       - "hello grucloud"                                                   │
│     executionRoleArn: arn:aws:iam::840541460064:role/role-execution-batch  │
│     fargatePlatformConfiguration:                                          │
│       platformVersion: 1.4.0                                               │
│     image: public.ecr.aws/amazonlinux/amazonlinux:latest                   │
│     networkConfiguration:                                                  │
│       assignPublicIp: DISABLED                                             │
│     resourceRequirements:                                                  │
│       - type: VCPU                                                         │
│         value: 1                                                           │
│       - type: MEMORY                                                       │
│         value: 2048                                                        │
│   jobDefinitionArn: arn:aws:batch:us-east-1:840541460064:job-definition/j… │
│   jobDefinitionName: job-definition                                        │
│   platformCapabilities:                                                    │
│     - "FARGATE"                                                            │
│   propagateTags: false                                                     │
│   revision: 6                                                              │
│   status: INACTIVE                                                         │
│   tags:                                                                    │
│     gc-managed-by: grucloud                                                │
│     gc-project-name: batch-simple                                          │
│     gc-stage: dev                                                          │
│     gc-created-by-provider: aws                                            │
│     Name: job-definition                                                   │
│   type: container                                                          │
│   latest: true                                                             │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: job-definition::1                                                    │
│ managedByUs: NO                                                            │
│ live:                                                                      │
│   containerProperties:                                                     │
│     command:                                                               │
│       - "echo"                                                             │
│       - "hello world"                                                      │
│     executionRoleArn: arn:aws:iam::840541460064:role/role-execution-batch  │
│     fargatePlatformConfiguration:                                          │
│       platformVersion: 1.4.0                                               │
│     image: public.ecr.aws/amazonlinux/amazonlinux:latest                   │
│     networkConfiguration:                                                  │
│       assignPublicIp: DISABLED                                             │
│     resourceRequirements:                                                  │
│       - type: VCPU                                                         │
│         value: 1                                                           │
│       - type: MEMORY                                                       │
│         value: 2048                                                        │
│   jobDefinitionArn: arn:aws:batch:us-east-1:840541460064:job-definition/j… │
│   jobDefinitionName: job-definition                                        │
│   platformCapabilities:                                                    │
│     - "FARGATE"                                                            │
│   propagateTags: false                                                     │
│   revision: 1                                                              │
│   status: INACTIVE                                                         │
│   tags:                                                                    │
│   type: container                                                          │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────┬────────────────────────────────────────────────────┤
│ Batch::JobDefinition │ job-definition                                     │
│                      │ job-definition::1                                  │
│                      │ job-definition::2                                  │
│                      │ job-definition::3                                  │
│                      │ job-definition::4                                  │
│                      │ job-definition::5                                  │
└──────────────────────┴────────────────────────────────────────────────────┘
6 resources, 1 type, 1 provider
Command "gc l -t Batch::JobDefinition" executed in 2s, 101 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
