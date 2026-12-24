// docs/Providers/AWS/resources/CodeBuild/Project.md
var frontmatter = {
	"id": "Project",
	"title": "Project"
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
var contentHtml = `<h1 id="project">Project</h1>
<p>Manages an <a href="https://console.aws.amazon.com/codesuite/codebuild/projects">AWS CodeBuild Project</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Project&quot;,
    group: &quot;CodeBuild&quot;,
    properties: ({}) => ({
      artifacts: {
        type: &quot;NO_ARTIFACTS&quot;,
      },
      environment: {
        computeType: &quot;BUILD_GENERAL1_SMALL&quot;,
        environmentVariables: [],
        image: &quot;aws/codebuild/amazonlinux2-x86_64-standard:4.0&quot;,
        imagePullCredentialsType: &quot;CODEBUILD&quot;,
        privilegedMode: true,
        type: &quot;LINUX_CONTAINER&quot;,
      },
      logsConfig: {
        cloudWatchLogs: {
          status: &quot;ENABLED&quot;,
        },
        s3Logs: {
          encryptionDisabled: false,
          status: &quot;DISABLED&quot;,
        },
      },
      name: &quot;my-project&quot;,
      source: {
        buildspec:
          &quot;version: 0.2\\n\\nphases:\\n  build:\\n    commands:\\n       - npm install\\n&quot;,
        location: &quot;https://github.com/grucloud/grucloud&quot;,
        type: &quot;GITHUB&quot;,
      },
      sourceVersion: &quot;main&quot;,
    }),
    dependencies: ({}) => ({
      serviceRole: &quot;codebuild-my-project-service-role&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Project"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CodeBuild"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">artifacts</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"NO_ARTIFACTS"</span>,
      },
      <span class="hljs-attr">environment</span>: {
        <span class="hljs-attr">computeType</span>: <span class="hljs-string">"BUILD_GENERAL1_SMALL"</span>,
        <span class="hljs-attr">environmentVariables</span>: [],
        <span class="hljs-attr">image</span>: <span class="hljs-string">"aws/codebuild/amazonlinux2-x86_64-standard:4.0"</span>,
        <span class="hljs-attr">imagePullCredentialsType</span>: <span class="hljs-string">"CODEBUILD"</span>,
        <span class="hljs-attr">privilegedMode</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"LINUX_CONTAINER"</span>,
      },
      <span class="hljs-attr">logsConfig</span>: {
        <span class="hljs-attr">cloudWatchLogs</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"ENABLED"</span>,
        },
        <span class="hljs-attr">s3Logs</span>: {
          <span class="hljs-attr">encryptionDisabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">status</span>: <span class="hljs-string">"DISABLED"</span>,
        },
      },
      <span class="hljs-attr">name</span>: <span class="hljs-string">"my-project"</span>,
      <span class="hljs-attr">source</span>: {
        <span class="hljs-attr">buildspec</span>:
          <span class="hljs-string">"version: 0.2\\n\\nphases:\\n  build:\\n    commands:\\n       - npm install\\n"</span>,
        <span class="hljs-attr">location</span>: <span class="hljs-string">"https://github.com/grucloud/grucloud"</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"GITHUB"</span>,
      },
      <span class="hljs-attr">sourceVersion</span>: <span class="hljs-string">"main"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">serviceRole</span>: <span class="hljs-string">"codebuild-my-project-service-role"</span>,
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../EC2/Vpc.md">Vpc</a></li>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">SecurityGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvents Target</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-codebuild/interfaces/createprojectcommandinput.html">CreateProjectCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodeBuild/codebuild-simple">codebuild-simple</a></li>
</ul>
<h2 id="list">List</h2>
<p>The projects can be filtered with the <em>Project</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Project
" style="position: relative;">gc l -t Project
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 CodeBuild::Project from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-project                                                     │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   arn: arn:aws:codebuild:us-east-1:840541460064:project/my-project   │
│   artifacts:                                                         │
│     type: NO_ARTIFACTS                                               │
│   badge:                                                             │
│     badgeEnabled: false                                              │
│   cache:                                                             │
│     type: NO_CACHE                                                   │
│   created: 2022-07-06T20:03:37.661Z                                  │
│   encryptionKey: arn:aws:kms:us-east-1:840541460064:alias/aws/s3     │
│   environment:                                                       │
│     computeType: BUILD_GENERAL1_SMALL                                │
│     environmentVariables: []                                         │
│     image: aws/codebuild/amazonlinux2-x86_64-standard:4.0            │
│     imagePullCredentialsType: CODEBUILD                              │
│     privilegedMode: true                                             │
│     type: LINUX_CONTAINER                                            │
│   lastModified: 2022-07-06T20:03:37.661Z                             │
│   logsConfig:                                                        │
│     cloudWatchLogs:                                                  │
│       status: ENABLED                                                │
│     s3Logs:                                                          │
│       encryptionDisabled: false                                      │
│       status: DISABLED                                               │
│   name: my-project                                                   │
│   projectVisibility: PRIVATE                                         │
│   queuedTimeoutInMinutes: 480                                        │
│   secondaryArtifacts: []                                             │
│   secondarySourceVersions: []                                        │
│   secondarySources: []                                               │
│   serviceRole: arn:aws:iam::840541460064:role/service-role/codebuil… │
│   source:                                                            │
│     buildspec: version: 0.2                                          │
│                                                                      │
│ phases:                                                              │
│   build:                                                             │
│     commands:                                                        │
│        - npm install                                                 │
│                                                                      │
│     gitCloneDepth: 1                                                 │
│     gitSubmodulesConfig:                                             │
│       fetchSubmodules: false                                         │
│     insecureSsl: false                                               │
│     location: https://github.com/grucloud/grucloud                   │
│     reportBuildStatus: false                                         │
│     type: GITHUB                                                     │
│   sourceVersion: main                                                │
│   tags: []                                                           │
│   timeoutInMinutes: 60                                               │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├────────────────────┬────────────────────────────────────────────────┤
│ CodeBuild::Project │ my-project                                     │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t CodeBuild::Project&quot; executed in 7s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 CodeBuild::Project from aws                                        │
├──────────────────────────────────────────────────────────────────────┤
│ name: my-project                                                     │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   arn: arn:aws:codebuild:us-east-1:840541460064:project/my-project   │
│   artifacts:                                                         │
│     type: NO_ARTIFACTS                                               │
│   badge:                                                             │
│     badgeEnabled: false                                              │
│   cache:                                                             │
│     type: NO_CACHE                                                   │
│   created: 2022-07-06T20:03:37.661Z                                  │
│   encryptionKey: arn:aws:kms:us-east-1:840541460064:alias/aws/s3     │
│   environment:                                                       │
│     computeType: BUILD_GENERAL1_SMALL                                │
│     environmentVariables: []                                         │
│     image: aws/codebuild/amazonlinux2-x86_64-standard:4.0            │
│     imagePullCredentialsType: CODEBUILD                              │
│     privilegedMode: true                                             │
│     type: LINUX_CONTAINER                                            │
│   lastModified: 2022-07-06T20:03:37.661Z                             │
│   logsConfig:                                                        │
│     cloudWatchLogs:                                                  │
│       status: ENABLED                                                │
│     s3Logs:                                                          │
│       encryptionDisabled: false                                      │
│       status: DISABLED                                               │
│   name: my-project                                                   │
│   projectVisibility: PRIVATE                                         │
│   queuedTimeoutInMinutes: 480                                        │
│   secondaryArtifacts: []                                             │
│   secondarySourceVersions: []                                        │
│   secondarySources: []                                               │
│   serviceRole: arn:aws:iam::840541460064:role/service-role/codebuil… │
│   source:                                                            │
│     buildspec: version: 0.2                                          │
│                                                                      │
│ phases:                                                              │
│   build:                                                             │
│     commands:                                                        │
│        - npm install                                                 │
│                                                                      │
│     gitCloneDepth: 1                                                 │
│     gitSubmodulesConfig:                                             │
│       fetchSubmodules: false                                         │
│     insecureSsl: false                                               │
│     location: https://github.com/grucloud/grucloud                   │
│     reportBuildStatus: false                                         │
│     type: GITHUB                                                     │
│   sourceVersion: main                                                │
│   tags: []                                                           │
│   timeoutInMinutes: 60                                               │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├────────────────────┬────────────────────────────────────────────────┤
│ CodeBuild::Project │ my-project                                     │
└────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t CodeBuild::Project" executed in 7s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
