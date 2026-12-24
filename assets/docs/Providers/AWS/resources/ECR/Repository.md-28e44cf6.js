// docs/Providers/AWS/resources/ECR/Repository.md
var frontmatter = {
	"id": "Repository",
	"title": "Repository"
};
var toc = { "children": [{
	"value": "Sample Code",
	"id": "sample-code",
	"level": 2,
	"children": [
		{
			"value": "Dependencies",
			"id": "dependencies",
			"level": 3,
			"children": []
		},
		{
			"value": "Used By",
			"id": "used-by",
			"level": 3,
			"children": []
		},
		{
			"value": "Full Examples",
			"id": "full-examples",
			"level": 3,
			"children": []
		},
		{
			"value": "Properties",
			"id": "properties",
			"level": 3,
			"children": []
		},
		{
			"value": "List",
			"id": "list",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="repository">Repository</h1>
<p>Manages a <a href="https://console.aws.amazon.com/ecr/home">ECR Docker Repository</a></p>
<h2 id="sample-code">Sample Code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Repository&quot;,
    group: &quot;ECR&quot;,
    name: &quot;starhackit/lb&quot;,
    properties: ({ config }) => ({
      imageTagMutability: &quot;MUTABLE&quot;,
      imageScanningConfiguration: {
        scanOnPush: false,
      },
      encryptionConfiguration: {
        encryptionType: &quot;AES256&quot;,
      },
      policyText: {
        Version: &quot;2008-10-17&quot;,
        Statement: [
          {
            Sid: &quot;AllowPushPull&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              AWS: \`arn:aws:iam::\${config.accountId()}:root\`,
            },
            Action: [
              &quot;ecr:GetDownloadUrlForLayer&quot;,
              &quot;ecr:BatchGetImage&quot;,
              &quot;ecr:BatchCheckLayerAvailability&quot;,
              &quot;ecr:PutImage&quot;,
              &quot;ecr:InitiateLayerUpload&quot;,
              &quot;ecr:UploadLayerPart&quot;,
              &quot;ecr:CompleteLayerUpload&quot;,
            ],
          },
        ],
      },
      lifecyclePolicyText: {
        rules: [
          {
            rulePriority: 1,
            description: &quot;Expire images older than 14 days&quot;,
            selection: {
              tagStatus: &quot;untagged&quot;,
              countType: &quot;sinceImagePushed&quot;,
              countUnit: &quot;days&quot;,
              countNumber: 14,
            },
            action: {
              type: &quot;expire&quot;,
            },
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Repository"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECR"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"starhackit/lb"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">imageTagMutability</span>: <span class="hljs-string">"MUTABLE"</span>,
      <span class="hljs-attr">imageScanningConfiguration</span>: {
        <span class="hljs-attr">scanOnPush</span>: <span class="hljs-literal">false</span>,
      },
      <span class="hljs-attr">encryptionConfiguration</span>: {
        <span class="hljs-attr">encryptionType</span>: <span class="hljs-string">"AES256"</span>,
      },
      <span class="hljs-attr">policyText</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2008-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"AllowPushPull"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-attr">AWS</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:root\`</span>,
            },
            <span class="hljs-title class_">Action</span>: [
              <span class="hljs-string">"ecr:GetDownloadUrlForLayer"</span>,
              <span class="hljs-string">"ecr:BatchGetImage"</span>,
              <span class="hljs-string">"ecr:BatchCheckLayerAvailability"</span>,
              <span class="hljs-string">"ecr:PutImage"</span>,
              <span class="hljs-string">"ecr:InitiateLayerUpload"</span>,
              <span class="hljs-string">"ecr:UploadLayerPart"</span>,
              <span class="hljs-string">"ecr:CompleteLayerUpload"</span>,
            ],
          },
        ],
      },
      <span class="hljs-attr">lifecyclePolicyText</span>: {
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">rulePriority</span>: <span class="hljs-number">1</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">"Expire images older than 14 days"</span>,
            <span class="hljs-attr">selection</span>: {
              <span class="hljs-attr">tagStatus</span>: <span class="hljs-string">"untagged"</span>,
              <span class="hljs-attr">countType</span>: <span class="hljs-string">"sinceImagePushed"</span>,
              <span class="hljs-attr">countUnit</span>: <span class="hljs-string">"days"</span>,
              <span class="hljs-attr">countNumber</span>: <span class="hljs-number">14</span>,
            },
            <span class="hljs-attr">action</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">"expire"</span>,
            },
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
</ul>
<h3 id="full-examples">Full Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECR/repository">Registry and Repository</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-ecr">Code Pipeline</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppRunner/apprunner-simple">App Runner</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li>
<p><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecr/interfaces/setrepositorypolicycommandinput.html">SetRepositoryPolicyCommandInput</a></p>
</li>
<li>
<p><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecr/interfaces/putlifecyclepolicycommandinput.html">PutLifecyclePolicyCommandInput</a></p>
</li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t ECR::Repository
" style="position: relative;">gc l -t ECR::Repository
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ECR::Repository from aws                                                            │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit/lb                                                                   │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   createdAt: 2022-07-30T11:08:11.000Z                                                 │
│   encryptionConfiguration:                                                            │
│     encryptionType: AES256                                                            │
│   imageScanningConfiguration:                                                         │
│     scanOnPush: false                                                                 │
│   imageTagMutability: MUTABLE                                                         │
│   registryId: 840541460064                                                            │
│   repositoryArn: arn:aws:ecr:us-east-1:840541460064:repository/starhackit/lb          │
│   repositoryName: starhackit/lb                                                       │
│   repositoryUri: 840541460064.dkr.ecr.us-east-1.amazonaws.com/starhackit/lb           │
│   lifecyclePolicyText:                                                                │
│     rules:                                                                            │
│       - rulePriority: 1                                                               │
│         description: Expire images older than 14 days                                 │
│         selection:                                                                    │
│           tagStatus: untagged                                                         │
│           countType: sinceImagePushed                                                 │
│           countUnit: days                                                             │
│           countNumber: 14                                                             │
│         action:                                                                       │
│           type: expire                                                                │
│   tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: aws-ecr-repository                                                       │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: starhackit/lb                                                            │
│   policyText:                                                                         │
│     Version: 2008-10-17                                                               │
│     Statement:                                                                        │
│       - Sid: AllowPushPull                                                            │
│         Effect: Allow                                                                 │
│         Principal:                                                                    │
│           AWS: arn:aws:iam::840541460064:root                                         │
│         Action:                                                                       │
│           - &quot;ecr:GetDownloadUrlForLayer&quot;                                              │
│           - &quot;ecr:BatchGetImage&quot;                                                       │
│           - &quot;ecr:BatchCheckLayerAvailability&quot;                                         │
│           - &quot;ecr:PutImage&quot;                                                            │
│           - &quot;ecr:InitiateLayerUpload&quot;                                                 │
│           - &quot;ecr:UploadLayerPart&quot;                                                     │
│           - &quot;ecr:CompleteLayerUpload&quot;                                                 │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├─────────────────┬────────────────────────────────────────────────────────────────────┤
│ ECR::Repository │ starhackit/lb                                                      │
└─────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ECR::Repository&quot; executed in 5s, 114 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ECR::Repository from aws                                                            │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit/lb                                                                   │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   createdAt: 2022-07-30T11:08:11.000Z                                                 │
│   encryptionConfiguration:                                                            │
│     encryptionType: AES256                                                            │
│   imageScanningConfiguration:                                                         │
│     scanOnPush: false                                                                 │
│   imageTagMutability: MUTABLE                                                         │
│   registryId: 840541460064                                                            │
│   repositoryArn: arn:aws:ecr:us-east-1:840541460064:repository/starhackit/lb          │
│   repositoryName: starhackit/lb                                                       │
│   repositoryUri: 840541460064.dkr.ecr.us-east-1.amazonaws.com/starhackit/lb           │
│   lifecyclePolicyText:                                                                │
│     rules:                                                                            │
│       - rulePriority: 1                                                               │
│         description: Expire images older than 14 days                                 │
│         selection:                                                                    │
│           tagStatus: untagged                                                         │
│           countType: sinceImagePushed                                                 │
│           countUnit: days                                                             │
│           countNumber: 14                                                             │
│         action:                                                                       │
│           type: expire                                                                │
│   tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: aws-ecr-repository                                                       │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: starhackit/lb                                                            │
│   policyText:                                                                         │
│     Version: 2008-10-17                                                               │
│     Statement:                                                                        │
│       - Sid: AllowPushPull                                                            │
│         Effect: Allow                                                                 │
│         Principal:                                                                    │
│           AWS: arn:aws:iam::840541460064:root                                         │
│         Action:                                                                       │
│           - "ecr:GetDownloadUrlForLayer"                                              │
│           - "ecr:BatchGetImage"                                                       │
│           - "ecr:BatchCheckLayerAvailability"                                         │
│           - "ecr:PutImage"                                                            │
│           - "ecr:InitiateLayerUpload"                                                 │
│           - "ecr:UploadLayerPart"                                                     │
│           - "ecr:CompleteLayerUpload"                                                 │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├─────────────────┬────────────────────────────────────────────────────────────────────┤
│ ECR::Repository │ starhackit/lb                                                      │
└─────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ECR::Repository" executed in 5s, 114 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
