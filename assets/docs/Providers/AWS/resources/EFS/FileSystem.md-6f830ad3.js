// docs/Providers/AWS/resources/EFS/FileSystem.md
var frontmatter = {
	"id": "FileSystem",
	"title": "File System"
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
var contentHtml = `<h1 id="file-system">File System</h1>
<p>Provides an <a href="https://console.aws.amazon.com/efs/home">EFS File System</a>.</p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileSystem&quot;,
    group: &quot;EFS&quot;,
    name: &quot;fs-0aaaf7b0715648e5b&quot;,
    properties: ({}) => ({
      Encrypted: false,
      PerformanceMode: &quot;generalPurpose&quot;,
      ThroughputMode: &quot;bursting&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileSystem"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EFS"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"fs-0aaaf7b0715648e5b"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Encrypted</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">PerformanceMode</span>: <span class="hljs-string">"generalPurpose"</span>,
      <span class="hljs-title class_">ThroughputMode</span>: <span class="hljs-string">"bursting"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EFS/efs-simple">efs simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-efs/interfaces/createfilesystemcommandinput.html">CreateFileSystemCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/JobDefinition.md">Batch Job Definition</a></li>
<li><a href="./AccessPoint.md">EFS AccessPoint</a></li>
<li><a href="./MountTarget.md">EFS MountTarget</a></li>
<li><a href="../Batch/JobDefinition.md">Batch Job Definition</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t FileSystem
" style="position: relative;">gc l -t FileSystem
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 EFS::FileSystem from aws                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: fs-0aaaf7b0715648e5b                                                   │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   CreationTime: 2022-04-09T16:05:36.000Z                                     │
│   CreationToken: fc87728f-8134-4111-85b4-576bb062db24                        │
│   Encrypted: false                                                           │
│   FileSystemArn: arn:aws:elasticfilesystem:us-east-1:840541460064:file-syst… │
│   FileSystemId: fs-0437bd05497b7a628                                         │
│   LifeCycleState: available                                                  │
│   Name: fs-0aaaf7b0715648e5b                                                 │
│   NumberOfMountTargets: 2                                                    │
│   OwnerId: 840541460064                                                      │
│   PerformanceMode: generalPurpose                                            │
│   SizeInBytes:                                                               │
│     Value: 6144                                                              │
│     ValueInIA: 0                                                             │
│     ValueInStandard: 6144                                                    │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: efs-simple                                                      │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: fs-0aaaf7b0715648e5b                                            │
│   ThroughputMode: bursting                                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├─────────────────┬───────────────────────────────────────────────────────────┤
│ EFS::FileSystem │ fs-0aaaf7b0715648e5b                                      │
└─────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t FileSystem&quot; executed in 6s, 179 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 EFS::FileSystem from aws                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: fs-0aaaf7b0715648e5b                                                   │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   CreationTime: 2022-04-09T16:05:36.000Z                                     │
│   CreationToken: fc87728f-8134-4111-85b4-576bb062db24                        │
│   Encrypted: false                                                           │
│   FileSystemArn: arn:aws:elasticfilesystem:us-east-1:840541460064:file-syst… │
│   FileSystemId: fs-0437bd05497b7a628                                         │
│   LifeCycleState: available                                                  │
│   Name: fs-0aaaf7b0715648e5b                                                 │
│   NumberOfMountTargets: 2                                                    │
│   OwnerId: 840541460064                                                      │
│   PerformanceMode: generalPurpose                                            │
│   SizeInBytes:                                                               │
│     Value: 6144                                                              │
│     ValueInIA: 0                                                             │
│     ValueInStandard: 6144                                                    │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: efs-simple                                                      │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: fs-0aaaf7b0715648e5b                                            │
│   ThroughputMode: bursting                                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├─────────────────┬───────────────────────────────────────────────────────────┤
│ EFS::FileSystem │ fs-0aaaf7b0715648e5b                                      │
└─────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t FileSystem" executed in 6s, 179 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
