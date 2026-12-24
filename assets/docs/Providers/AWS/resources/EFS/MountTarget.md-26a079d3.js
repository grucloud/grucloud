// docs/Providers/AWS/resources/EFS/MountTarget.md
var frontmatter = {
	"id": "MountTarget",
	"title": "Mount Target"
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
var contentHtml = `<h1 id="mount-target">Mount Target</h1>
<p>Provides an <a href="https://console.aws.amazon.com/efs/home">EFS Mount Target</a>.</p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MountTarget&quot;,
    group: &quot;EFS&quot;,
    properties: ({ config }) => ({
      AvailabilityZoneName: \`\${config.region}a\`,
    }),
    dependencies: () => ({
      fileSystem: &quot;fs-0aaaf7b0715648e5b&quot;,
      subnet: &quot;EfsLambdaSubnetA&quot;,
      securityGroups: [&quot;sam-app-EfsLambdaSecurityGroup-JLAY31AJ7BL9&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MountTarget"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EFS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">AvailabilityZoneName</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">fileSystem</span>: <span class="hljs-string">"fs-0aaaf7b0715648e5b"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"EfsLambdaSubnetA"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sam-app-EfsLambdaSecurityGroup-JLAY31AJ7BL9"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-efs/interfaces/createmounttargetcommandinput.html">CreateMountTargetCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./FileSystem.md">EFS FileSystem</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 SecurityGroup</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MountTarget
" style="position: relative;">gc l -t MountTarget
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────┐
│ 2 EFS::MountTarget from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: mount-target::fs-0aaaf7b0715648e5b::a                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   AvailabilityZoneId: use1-az4                                                │
│   AvailabilityZoneName: us-east-1a                                            │
│   FileSystemId: fs-0437bd05497b7a628                                          │
│   IpAddress: 10.0.0.151                                                       │
│   LifeCycleState: available                                                   │
│   MountTargetId: fsmt-04ea2793ee9299d99                                       │
│   NetworkInterfaceId: eni-02fd4f9d6a6671b78                                   │
│   OwnerId: 840541460064                                                       │
│   SubnetId: subnet-03fe2af1b1fe74c32                                          │
│   VpcId: vpc-04fa3a03347599fa6                                                │
│   SecurityGroups:                                                             │
│     - &quot;sg-002bc3887be24b4be&quot;                                                  │
│                                                                               │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: mount-target::fs-0aaaf7b0715648e5b::b                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   AvailabilityZoneId: use1-az6                                                │
│   AvailabilityZoneName: us-east-1b                                            │
│   FileSystemId: fs-0437bd05497b7a628                                          │
│   IpAddress: 10.0.1.22                                                        │
│   LifeCycleState: available                                                   │
│   MountTargetId: fsmt-0070c60e1c1fb4929                                       │
│   NetworkInterfaceId: eni-05068070c6b6a0b07                                   │
│   OwnerId: 840541460064                                                       │
│   SubnetId: subnet-02da456afc1513848                                          │
│   VpcId: vpc-04fa3a03347599fa6                                                │
│   SecurityGroups:                                                             │
│     - &quot;sg-002bc3887be24b4be&quot;                                                  │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ EFS::MountTarget │ mount-target::fs-0aaaf7b0715648e5b::a                     │
│                  │ mount-target::fs-0aaaf7b0715648e5b::b                     │
└──────────────────┴───────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t EFS::MountTarget&quot; executed in 5s, 176 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────┐
│ 2 EFS::MountTarget from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: mount-target::fs-0aaaf7b0715648e5b::a                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   AvailabilityZoneId: use1-az4                                                │
│   AvailabilityZoneName: us-east-1a                                            │
│   FileSystemId: fs-0437bd05497b7a628                                          │
│   IpAddress: 10.0.0.151                                                       │
│   LifeCycleState: available                                                   │
│   MountTargetId: fsmt-04ea2793ee9299d99                                       │
│   NetworkInterfaceId: eni-02fd4f9d6a6671b78                                   │
│   OwnerId: 840541460064                                                       │
│   SubnetId: subnet-03fe2af1b1fe74c32                                          │
│   VpcId: vpc-04fa3a03347599fa6                                                │
│   SecurityGroups:                                                             │
│     - "sg-002bc3887be24b4be"                                                  │
│                                                                               │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: mount-target::fs-0aaaf7b0715648e5b::b                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   AvailabilityZoneId: use1-az6                                                │
│   AvailabilityZoneName: us-east-1b                                            │
│   FileSystemId: fs-0437bd05497b7a628                                          │
│   IpAddress: 10.0.1.22                                                        │
│   LifeCycleState: available                                                   │
│   MountTargetId: fsmt-0070c60e1c1fb4929                                       │
│   NetworkInterfaceId: eni-05068070c6b6a0b07                                   │
│   OwnerId: 840541460064                                                       │
│   SubnetId: subnet-02da456afc1513848                                          │
│   VpcId: vpc-04fa3a03347599fa6                                                │
│   SecurityGroups:                                                             │
│     - "sg-002bc3887be24b4be"                                                  │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ EFS::MountTarget │ mount-target::fs-0aaaf7b0715648e5b::a                     │
│                  │ mount-target::fs-0aaaf7b0715648e5b::b                     │
└──────────────────┴───────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t EFS::MountTarget" executed in 5s, 176 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
