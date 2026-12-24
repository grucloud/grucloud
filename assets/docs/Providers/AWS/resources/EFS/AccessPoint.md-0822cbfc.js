// docs/Providers/AWS/resources/EFS/AccessPoint.md
var frontmatter = {
	"id": "AccessPoint",
	"title": "Access Point"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="access-point">Access Point</h1>
<p>Provides an <a href="https://console.aws.amazon.com/efs/home">EFS Access Point</a>.</p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AccessPoint&quot;,
    group: &quot;EFS&quot;,
    name: &quot;fsap-0b3ae155f60ccbb8c&quot;,
    properties: ({}) => ({
      PosixUser: {
        Gid: 1000,
        SecondaryGids: [],
        Uid: 1000,
      },
      RootDirectory: {
        CreationInfo: {
          OwnerGid: 1000,
          OwnerUid: 1000,
          Permissions: &quot;755&quot;,
        },
        Path: &quot;/lambda&quot;,
      },
    }),
    dependencies: () => ({
      fileSystem: &quot;fs-0aaaf7b0715648e5b&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AccessPoint"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EFS"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"fsap-0b3ae155f60ccbb8c"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PosixUser</span>: {
        <span class="hljs-title class_">Gid</span>: <span class="hljs-number">1000</span>,
        <span class="hljs-title class_">SecondaryGids</span>: [],
        <span class="hljs-title class_">Uid</span>: <span class="hljs-number">1000</span>,
      },
      <span class="hljs-title class_">RootDirectory</span>: {
        <span class="hljs-title class_">CreationInfo</span>: {
          <span class="hljs-title class_">OwnerGid</span>: <span class="hljs-number">1000</span>,
          <span class="hljs-title class_">OwnerUid</span>: <span class="hljs-number">1000</span>,
          <span class="hljs-title class_">Permissions</span>: <span class="hljs-string">"755"</span>,
        },
        <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/lambda"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">fileSystem</span>: <span class="hljs-string">"fs-0aaaf7b0715648e5b"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-efs/interfaces/createaccesspointcommandinput.html">CreateAccessPointCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./FileSystem.md">EFS FileSystem</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t EFS::AccessPoint
" style="position: relative;">gc l -t EFS::AccessPoint
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EFS::AccessPoint from aws                                               │
├───────────────────────────────────────────────────────────────────────────┤
│ name: fsap-0ef29121aa02af8f7                                              │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AccessPointArn: arn:aws:elasticfilesystem:us-east-1:840541460064:acces… │
│   AccessPointId: fsap-0d23a703748154860                                   │
│   ClientToken: 6a822b54-0d29-4d1f-95a4-a33a3f5ef623                       │
│   FileSystemId: fs-0045b8249835e7dd5                                      │
│   LifeCycleState: available                                               │
│   Name: fsap-0ef29121aa02af8f7                                            │
│   OwnerId: 840541460064                                                   │
│   PosixUser:                                                              │
│     Gid: 1000                                                             │
│     SecondaryGids: []                                                     │
│     Uid: 1000                                                             │
│   RootDirectory:                                                          │
│     CreationInfo:                                                         │
│       OwnerGid: 1000                                                      │
│       OwnerUid: 1000                                                      │
│       Permissions: 755                                                    │
│     Path: /lambda                                                         │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: efs-simple                                                   │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: fsap-0ef29121aa02af8f7                                       │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────┬───────────────────────────────────────────────────────┤
│ EFS::AccessPoint │ fsap-0ef29121aa02af8f7                                │
└──────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EFS::AccessPoint&quot; executed in 6s, 104 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EFS::AccessPoint from aws                                               │
├───────────────────────────────────────────────────────────────────────────┤
│ name: fsap-0ef29121aa02af8f7                                              │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AccessPointArn: arn:aws:elasticfilesystem:us-east-1:840541460064:acces… │
│   AccessPointId: fsap-0d23a703748154860                                   │
│   ClientToken: 6a822b54-0d29-4d1f-95a4-a33a3f5ef623                       │
│   FileSystemId: fs-0045b8249835e7dd5                                      │
│   LifeCycleState: available                                               │
│   Name: fsap-0ef29121aa02af8f7                                            │
│   OwnerId: 840541460064                                                   │
│   PosixUser:                                                              │
│     Gid: 1000                                                             │
│     SecondaryGids: []                                                     │
│     Uid: 1000                                                             │
│   RootDirectory:                                                          │
│     CreationInfo:                                                         │
│       OwnerGid: 1000                                                      │
│       OwnerUid: 1000                                                      │
│       Permissions: 755                                                    │
│     Path: /lambda                                                         │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: efs-simple                                                   │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: fsap-0ef29121aa02af8f7                                       │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────┬───────────────────────────────────────────────────────┤
│ EFS::AccessPoint │ fsap-0ef29121aa02af8f7                                │
└──────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EFS::AccessPoint" executed in 6s, 104 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
