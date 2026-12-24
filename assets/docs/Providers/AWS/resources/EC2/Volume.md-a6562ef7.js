// docs/Providers/AWS/resources/EC2/Volume.md
var frontmatter = {
	"id": "Volume",
	"title": "Volume"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="volume">Volume</h1>
<p>Manages a <a href="https://console.aws.amazon.com/ec2/v2/home?#Volumes:">EBS Volume</a></p>
<p>This example will create a volume.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Volume&quot;,
    group: &quot;EC2&quot;,
    name: &quot;volume&quot;,
    properties: ({ config }) => ({
      Size: 5,
      VolumeType: &quot;standard&quot;,
      AvailabilityZone: \`\${config.region}a\`,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Volume"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"volume"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Size</span>: <span class="hljs-number">5</span>,
      <span class="hljs-title class_">VolumeType</span>: <span class="hljs-string">"standard"</span>,
      <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/volume">basic volume example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">instance in a VPC with volume</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvolumecommandinput.html">CreateVolumeCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VolumeAttachment.md">EC2 VolumeAttachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2:Volume
" style="position: relative;">gc l -t EC2:Volume
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::Volume from aws                                                                                  │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-volume                                                                                         │
│ managedByUs: Yes                                                                                        │
│ live:                                                                                                   │
│   Attachments:                                                                                          │
│     - AttachTime: 2022-08-05T20:31:22.000Z                                                              │
│       Device: /dev/sdb                                                                                  │
│       InstanceId: i-0c4000df98f503ebe                                                                   │
│       State: attached                                                                                   │
│       VolumeId: vol-075acdf1dab1c78bc                                                                   │
│       DeleteOnTermination: false                                                                        │
│   AvailabilityZone: us-east-1a                                                                          │
│   CreateTime: 2022-08-05T20:30:28.099Z                                                                  │
│   Encrypted: false                                                                                      │
│   Size: 1                                                                                               │
│   SnapshotId:                                                                                           │
│   State: in-use                                                                                         │
│   VolumeId: vol-075acdf1dab1c78bc                                                                       │
│   Iops: 3000                                                                                            │
│   Tags:                                                                                                 │
│     - Key: gc-created-by-provider                                                                       │
│       Value: aws                                                                                        │
│     - Key: gc-managed-by                                                                                │
│       Value: grucloud                                                                                   │
│     - Key: gc-project-name                                                                              │
│       Value: @grucloud/example-aws-volume                                                               │
│     - Key: gc-stage                                                                                     │
│       Value: dev                                                                                        │
│     - Key: Name                                                                                         │
│       Value: my-volume                                                                                  │
│   VolumeType: gp3                                                                                       │
│   MultiAttachEnabled: false                                                                             │
│   Throughput: 125                                                                                       │
│                                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vol-02a734bb6db125973                                                                             │
│ managedByUs: NO                                                                                         │
│ live:                                                                                                   │
│   Attachments:                                                                                          │
│     - AttachTime: 2022-08-05T20:30:30.000Z                                                              │
│       Device: /dev/xvda                                                                                 │
│       InstanceId: i-0c4000df98f503ebe                                                                   │
│       State: attached                                                                                   │
│       VolumeId: vol-02a734bb6db125973                                                                   │
│       DeleteOnTermination: true                                                                         │
│   AvailabilityZone: us-east-1a                                                                          │
│   CreateTime: 2022-08-05T20:30:30.919Z                                                                  │
│   Encrypted: false                                                                                      │
│   Size: 8                                                                                               │
│   SnapshotId: snap-08cbb15f1c8eb5387                                                                    │
│   State: in-use                                                                                         │
│   VolumeId: vol-02a734bb6db125973                                                                       │
│   Iops: 100                                                                                             │
│   VolumeType: gp2                                                                                       │
│   MultiAttachEnabled: false                                                                             │
│                                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                    │
├─────────────┬──────────────────────────────────────────────────────────────────────────────────────────┤
│ EC2::Volume │ my-volume                                                                                │
│             │ vol-02a734bb6db125973                                                                    │
└─────────────┴──────────────────────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::Volume&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::Volume from aws                                                                                  │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-volume                                                                                         │
│ managedByUs: Yes                                                                                        │
│ live:                                                                                                   │
│   Attachments:                                                                                          │
│     - AttachTime: 2022-08-05T20:31:22.000Z                                                              │
│       Device: /dev/sdb                                                                                  │
│       InstanceId: i-0c4000df98f503ebe                                                                   │
│       State: attached                                                                                   │
│       VolumeId: vol-075acdf1dab1c78bc                                                                   │
│       DeleteOnTermination: false                                                                        │
│   AvailabilityZone: us-east-1a                                                                          │
│   CreateTime: 2022-08-05T20:30:28.099Z                                                                  │
│   Encrypted: false                                                                                      │
│   Size: 1                                                                                               │
│   SnapshotId:                                                                                           │
│   State: in-use                                                                                         │
│   VolumeId: vol-075acdf1dab1c78bc                                                                       │
│   Iops: 3000                                                                                            │
│   Tags:                                                                                                 │
│     - Key: gc-created-by-provider                                                                       │
│       Value: aws                                                                                        │
│     - Key: gc-managed-by                                                                                │
│       Value: grucloud                                                                                   │
│     - Key: gc-project-name                                                                              │
│       Value: @grucloud/example-aws-volume                                                               │
│     - Key: gc-stage                                                                                     │
│       Value: dev                                                                                        │
│     - Key: Name                                                                                         │
│       Value: my-volume                                                                                  │
│   VolumeType: gp3                                                                                       │
│   MultiAttachEnabled: false                                                                             │
│   Throughput: 125                                                                                       │
│                                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vol-02a734bb6db125973                                                                             │
│ managedByUs: NO                                                                                         │
│ live:                                                                                                   │
│   Attachments:                                                                                          │
│     - AttachTime: 2022-08-05T20:30:30.000Z                                                              │
│       Device: /dev/xvda                                                                                 │
│       InstanceId: i-0c4000df98f503ebe                                                                   │
│       State: attached                                                                                   │
│       VolumeId: vol-02a734bb6db125973                                                                   │
│       DeleteOnTermination: true                                                                         │
│   AvailabilityZone: us-east-1a                                                                          │
│   CreateTime: 2022-08-05T20:30:30.919Z                                                                  │
│   Encrypted: false                                                                                      │
│   Size: 8                                                                                               │
│   SnapshotId: snap-08cbb15f1c8eb5387                                                                    │
│   State: in-use                                                                                         │
│   VolumeId: vol-02a734bb6db125973                                                                       │
│   Iops: 100                                                                                             │
│   VolumeType: gp2                                                                                       │
│   MultiAttachEnabled: false                                                                             │
│                                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                    │
├─────────────┬──────────────────────────────────────────────────────────────────────────────────────────┤
│ EC2::Volume │ my-volume                                                                                │
│             │ vol-02a734bb6db125973                                                                    │
└─────────────┴──────────────────────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t EC2::Volume" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
