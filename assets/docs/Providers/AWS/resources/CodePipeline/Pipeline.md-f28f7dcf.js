// docs/Providers/AWS/resources/CodePipeline/Pipeline.md
var frontmatter = {
	"id": "Pipeline",
	"title": "Pipeline"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "Properties",
		"id": "properties",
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
var contentHtml = `<h1 id="pipeline">Pipeline</h1>
<p>Manages an <a href="https://console.aws.amazon.com/codesuite/codepipeline/pipelines">AWS CodePipeline Pipeline</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Pipeline&quot;,
    group: &quot;CodePipeline&quot;,
    properties: ({}) => ({
      pipeline: {
        artifactStore: {
          location: &quot;codepipeline-us-east-1-149415713660&quot;,
          type: &quot;S3&quot;,
        },
        name: &quot;my-pipeline&quot;,
        stages: [
          {
            actions: [
              {
                actionTypeId: {
                  category: &quot;Source&quot;,
                  owner: &quot;AWS&quot;,
                  provider: &quot;ECR&quot;,
                  version: &quot;1&quot;,
                },
                configuration: {
                  RepositoryName: &quot;starhackit&quot;,
                },
                inputArtifacts: [],
                name: &quot;Source&quot;,
                namespace: &quot;SourceVariables&quot;,
                outputArtifacts: [
                  {
                    name: &quot;SourceArtifact&quot;,
                  },
                ],
                region: &quot;us-east-1&quot;,
                runOrder: 1,
              },
            ],
            name: &quot;Source&quot;,
          },
          {
            actions: [
              {
                actionTypeId: {
                  category: &quot;Build&quot;,
                  owner: &quot;AWS&quot;,
                  provider: &quot;CodeBuild&quot;,
                  version: &quot;1&quot;,
                },
                configuration: {
                  ProjectName: &quot;my-project&quot;,
                },
                inputArtifacts: [
                  {
                    name: &quot;SourceArtifact&quot;,
                  },
                ],
                name: &quot;Build&quot;,
                namespace: &quot;BuildVariables&quot;,
                outputArtifacts: [
                  {
                    name: &quot;BuildArtifact&quot;,
                  },
                ],
                region: &quot;us-east-1&quot;,
                runOrder: 1,
              },
            ],
            name: &quot;Build&quot;,
          },
        ],
        version: 1,
      },
    }),
    dependencies: ({}) => ({
      role: &quot;AWSCodePipelineServiceRole-my-pipeline&quot;,
      codeBuildProject: [&quot;my-project&quot;],
      ecrRepository: [&quot;starhackit&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Pipeline"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CodePipeline"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">pipeline</span>: {
        <span class="hljs-attr">artifactStore</span>: {
          <span class="hljs-attr">location</span>: <span class="hljs-string">"codepipeline-us-east-1-149415713660"</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">"S3"</span>,
        },
        <span class="hljs-attr">name</span>: <span class="hljs-string">"my-pipeline"</span>,
        <span class="hljs-attr">stages</span>: [
          {
            <span class="hljs-attr">actions</span>: [
              {
                <span class="hljs-attr">actionTypeId</span>: {
                  <span class="hljs-attr">category</span>: <span class="hljs-string">"Source"</span>,
                  <span class="hljs-attr">owner</span>: <span class="hljs-string">"AWS"</span>,
                  <span class="hljs-attr">provider</span>: <span class="hljs-string">"ECR"</span>,
                  <span class="hljs-attr">version</span>: <span class="hljs-string">"1"</span>,
                },
                <span class="hljs-attr">configuration</span>: {
                  <span class="hljs-title class_">RepositoryName</span>: <span class="hljs-string">"starhackit"</span>,
                },
                <span class="hljs-attr">inputArtifacts</span>: [],
                <span class="hljs-attr">name</span>: <span class="hljs-string">"Source"</span>,
                <span class="hljs-attr">namespace</span>: <span class="hljs-string">"SourceVariables"</span>,
                <span class="hljs-attr">outputArtifacts</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"SourceArtifact"</span>,
                  },
                ],
                <span class="hljs-attr">region</span>: <span class="hljs-string">"us-east-1"</span>,
                <span class="hljs-attr">runOrder</span>: <span class="hljs-number">1</span>,
              },
            ],
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Source"</span>,
          },
          {
            <span class="hljs-attr">actions</span>: [
              {
                <span class="hljs-attr">actionTypeId</span>: {
                  <span class="hljs-attr">category</span>: <span class="hljs-string">"Build"</span>,
                  <span class="hljs-attr">owner</span>: <span class="hljs-string">"AWS"</span>,
                  <span class="hljs-attr">provider</span>: <span class="hljs-string">"CodeBuild"</span>,
                  <span class="hljs-attr">version</span>: <span class="hljs-string">"1"</span>,
                },
                <span class="hljs-attr">configuration</span>: {
                  <span class="hljs-title class_">ProjectName</span>: <span class="hljs-string">"my-project"</span>,
                },
                <span class="hljs-attr">inputArtifacts</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"SourceArtifact"</span>,
                  },
                ],
                <span class="hljs-attr">name</span>: <span class="hljs-string">"Build"</span>,
                <span class="hljs-attr">namespace</span>: <span class="hljs-string">"BuildVariables"</span>,
                <span class="hljs-attr">outputArtifacts</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"BuildArtifact"</span>,
                  },
                ],
                <span class="hljs-attr">region</span>: <span class="hljs-string">"us-east-1"</span>,
                <span class="hljs-attr">runOrder</span>: <span class="hljs-number">1</span>,
              },
            ],
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Build"</span>,
          },
        ],
        <span class="hljs-attr">version</span>: <span class="hljs-number">1</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"AWSCodePipelineServiceRole-my-pipeline"</span>,
      <span class="hljs-attr">codeBuildProject</span>: [<span class="hljs-string">"my-project"</span>],
      <span class="hljs-attr">ecrRepository</span>: [<span class="hljs-string">"starhackit"</span>],
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../CodeStarConnections/Connection.md">CodeStarConnections Connection</a></li>
<li><a href="../CodeBuild/Project.md">CodeBuild Project</a></li>
<li><a href="../ECR/Repository.md">ECR Repository</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvents Target</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-codepipeline/interfaces/createpipelinecommandinput.html">CreatePipelineCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-ecr">CodePipeline code-pipeline-ecr</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-simple">CodePipeline code-pipeline-simple</a></li>
</ul>
<h2 id="list">List</h2>
<p>The pipelines can be filtered with the <em>Pipeline</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CodePipeline::Pipeline
" style="position: relative;">gc l -t CodePipeline::Pipeline
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodePipeline::Pipeline from aws                                                       │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-pipeline                                                                       │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   artifactStore:                                                                        │
│     location: codepipeline-us-east-1-709458114120                                       │
│     type: S3                                                                            │
│   name: my-pipeline                                                                     │
│   roleArn: arn:aws:iam::840541460064:role/service-role/AWSCodePipelineServiceRole-us-e… │
│   stages:                                                                               │
│     - actions:                                                                          │
│         - actionTypeId:                                                                 │
│             category: Source                                                            │
│             owner: AWS                                                                  │
│             provider: CodeStarSourceConnection                                          │
│             version: 1                                                                  │
│           configuration:                                                                │
│             BranchName: master                                                          │
│             ConnectionArn: arn:aws:codestar-connections:us-east-1:840541460064:connect… │
│             FullRepositoryId: FredericHeem/starhackit                                   │
│             OutputArtifactFormat: CODE_ZIP                                              │
│           inputArtifacts: []                                                            │
│           name: Source                                                                  │
│           namespace: SourceVariables                                                    │
│           outputArtifacts:                                                              │
│             - name: SourceArtifact                                                      │
│           region: us-east-1                                                             │
│           runOrder: 1                                                                   │
│       name: Source                                                                      │
│     - actions:                                                                          │
│         - actionTypeId:                                                                 │
│             category: Build                                                             │
│             owner: AWS                                                                  │
│             provider: CodeBuild                                                         │
│             version: 1                                                                  │
│           configuration:                                                                │
│             ProjectName: starhackit                                                     │
│           inputArtifacts:                                                               │
│             - name: SourceArtifact                                                      │
│           name: Build                                                                   │
│           namespace: BuildVariables                                                     │
│           outputArtifacts:                                                              │
│             - name: BuildArtifact                                                       │
│           region: us-east-1                                                             │
│           runOrder: 1                                                                   │
│       name: Build                                                                       │
│   version: 1                                                                            │
│   pipelineArn: arn:aws:codepipeline:us-east-1:840541460064:my-pipeline                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├────────────────────────┬───────────────────────────────────────────────────────────────┤
│ CodePipeline::Pipeline │ my-pipeline                                                   │
└────────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CodePipeline::Pipeline&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodePipeline::Pipeline from aws                                                       │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-pipeline                                                                       │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   artifactStore:                                                                        │
│     location: codepipeline-us-east-1-709458114120                                       │
│     type: S3                                                                            │
│   name: my-pipeline                                                                     │
│   roleArn: arn:aws:iam::840541460064:role/service-role/AWSCodePipelineServiceRole-us-e… │
│   stages:                                                                               │
│     - actions:                                                                          │
│         - actionTypeId:                                                                 │
│             category: Source                                                            │
│             owner: AWS                                                                  │
│             provider: CodeStarSourceConnection                                          │
│             version: 1                                                                  │
│           configuration:                                                                │
│             BranchName: master                                                          │
│             ConnectionArn: arn:aws:codestar-connections:us-east-1:840541460064:connect… │
│             FullRepositoryId: FredericHeem/starhackit                                   │
│             OutputArtifactFormat: CODE_ZIP                                              │
│           inputArtifacts: []                                                            │
│           name: Source                                                                  │
│           namespace: SourceVariables                                                    │
│           outputArtifacts:                                                              │
│             - name: SourceArtifact                                                      │
│           region: us-east-1                                                             │
│           runOrder: 1                                                                   │
│       name: Source                                                                      │
│     - actions:                                                                          │
│         - actionTypeId:                                                                 │
│             category: Build                                                             │
│             owner: AWS                                                                  │
│             provider: CodeBuild                                                         │
│             version: 1                                                                  │
│           configuration:                                                                │
│             ProjectName: starhackit                                                     │
│           inputArtifacts:                                                               │
│             - name: SourceArtifact                                                      │
│           name: Build                                                                   │
│           namespace: BuildVariables                                                     │
│           outputArtifacts:                                                              │
│             - name: BuildArtifact                                                       │
│           region: us-east-1                                                             │
│           runOrder: 1                                                                   │
│       name: Build                                                                       │
│   version: 1                                                                            │
│   pipelineArn: arn:aws:codepipeline:us-east-1:840541460064:my-pipeline                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├────────────────────────┬───────────────────────────────────────────────────────────────┤
│ CodePipeline::Pipeline │ my-pipeline                                                   │
└────────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CodePipeline::Pipeline" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
