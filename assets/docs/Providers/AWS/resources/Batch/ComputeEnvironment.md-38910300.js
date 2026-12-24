// docs/Providers/AWS/resources/Batch/ComputeEnvironment.md
var frontmatter = {
	"id": "ComputeEnvironment",
	"title": "Compute Environment"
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
var contentHtml = `<h1 id="compute-environment">Compute Environment</h1>
<p>Manages a <a href="https://console.aws.amazon.com/batch/home#compute-environments">Batch Compute Environment</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ComputeEnvironment&quot;,
    group: &quot;Batch&quot;,
    properties: ({ config }) => ({
      computeEnvironmentName: &quot;compute-environment&quot;,
      computeResources: {
        maxvCpus: 256,
        type: &quot;FARGATE&quot;,
      },
      serviceRole: \`arn:aws:iam::\${config.accountId()}:role/aws-service-role/batch.amazonaws.com/AWSServiceRoleForBatch\`,
      type: &quot;MANAGED&quot;,
    }),
    dependencies: ({}) => ({
      securityGroups: [&quot;sg::vpc-default::default&quot;],
      subnets: [
        &quot;vpc-default::subnet-default-a&quot;,
        &quot;vpc-default::subnet-default-b&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ComputeEnvironment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Batch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">computeEnvironmentName</span>: <span class="hljs-string">"compute-environment"</span>,
      <span class="hljs-attr">computeResources</span>: {
        <span class="hljs-attr">maxvCpus</span>: <span class="hljs-number">256</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"FARGATE"</span>,
      },
      <span class="hljs-attr">serviceRole</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:role/aws-service-role/batch.amazonaws.com/AWSServiceRoleForBatch\`</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">"MANAGED"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::vpc-default::default"</span>],
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"vpc-default::subnet-default-a"</span>,
        <span class="hljs-string">"vpc-default::subnet-default-b"</span>,
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-batch/interfaces/createcomputeenvironmentcommandinput.html">CreateComputeEnvironmentCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EKS/Cluster.md">EKS Cluster</a></li>
<li><a href="../EC2/LaunchTemplate.md">EC2 Launch Template</a></li>
<li><a href="../EC2/PlacementGroup.md">EC2 Placement Group</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./JobQueue.md">Batch Job Queue</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Batch/batch-simple">batch simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Batch::ComputeEnvironment
" style="position: relative;">gc l -t Batch::ComputeEnvironment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::ComputeEnvironment from aws                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: compute-environment                                                   │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   computeEnvironmentArn: arn:aws:batch:us-east-1:840541460064:compute-envi… │
│   computeEnvironmentName: compute-environment                               │
│   computeResources:                                                         │
│     ec2Configuration: []                                                    │
│     instanceTypes: []                                                       │
│     maxvCpus: 256                                                           │
│     securityGroupIds:                                                       │
│       - &quot;sg-4e82a670&quot;                                                       │
│     subnets:                                                                │
│       - &quot;subnet-b80a4ff5&quot;                                                   │
│       - &quot;subnet-df1ea980&quot;                                                   │
│     tags:                                                                   │
│     type: FARGATE                                                           │
│   ecsClusterArn: arn:aws:ecs:us-east-1:840541460064:cluster/AWSBatch-compu… │
│   serviceRole: arn:aws:iam::840541460064:role/aws-service-role/batch.amazo… │
│   state: ENABLED                                                            │
│   status: VALID                                                             │
│   statusReason: ComputeEnvironment Healthy                                  │
│   tags:                                                                     │
│   type: MANAGED                                                             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├───────────────────────────┬────────────────────────────────────────────────┤
│ Batch::ComputeEnvironment │ compute-environment                            │
└───────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Batch::ComputeEnvironment&quot; executed in 2s, 98 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 Batch::ComputeEnvironment from aws                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: compute-environment                                                   │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   computeEnvironmentArn: arn:aws:batch:us-east-1:840541460064:compute-envi… │
│   computeEnvironmentName: compute-environment                               │
│   computeResources:                                                         │
│     ec2Configuration: []                                                    │
│     instanceTypes: []                                                       │
│     maxvCpus: 256                                                           │
│     securityGroupIds:                                                       │
│       - "sg-4e82a670"                                                       │
│     subnets:                                                                │
│       - "subnet-b80a4ff5"                                                   │
│       - "subnet-df1ea980"                                                   │
│     tags:                                                                   │
│     type: FARGATE                                                           │
│   ecsClusterArn: arn:aws:ecs:us-east-1:840541460064:cluster/AWSBatch-compu… │
│   serviceRole: arn:aws:iam::840541460064:role/aws-service-role/batch.amazo… │
│   state: ENABLED                                                            │
│   status: VALID                                                             │
│   statusReason: ComputeEnvironment Healthy                                  │
│   tags:                                                                     │
│   type: MANAGED                                                             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├───────────────────────────┬────────────────────────────────────────────────┤
│ Batch::ComputeEnvironment │ compute-environment                            │
└───────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Batch::ComputeEnvironment" executed in 2s, 98 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
