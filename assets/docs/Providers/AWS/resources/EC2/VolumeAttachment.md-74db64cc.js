// docs/Providers/AWS/resources/EC2/VolumeAttachment.md
var frontmatter = {
	"id": "VolumeAttachment",
	"title": "Volume Attachment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Depenencies",
		"id": "depenencies",
		"level": 3,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="volume-attachment">Volume Attachment</h1>
<p>Provides an <a href="https://console.aws.amazon.com/ec2/v2/home?#Volumes:">Volume Attachment</a></p>
<p>This resource associates a volume to an EC2 instance.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VolumeAttachment&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      Device: &quot;/dev/sdf&quot;,
      DeleteOnTermination: false,
    }),
    dependencies: ({}) => ({
      volume: &quot;volume&quot;,
      instance: &quot;web-server-ec2-vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VolumeAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Device</span>: <span class="hljs-string">"/dev/sdf"</span>,
      <span class="hljs-title class_">DeleteOnTermination</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">volume</span>: <span class="hljs-string">"volume"</span>,
      <span class="hljs-attr">instance</span>: <span class="hljs-string">"web-server-ec2-vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/volume">instance with volume</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">instance in a VPC with volume</a></li>
</ul>
<h3 id="depenencies">Depenencies</h3>
<ul>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="./Volume.md">EC2 Volume</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the volume attachments with the <em>EC2::VolumeAttachment</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VolumeAttachment
" style="position: relative;">gc l -t EC2::VolumeAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VolumeAttachment from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: vol-attachment::volume-test-volume::server-4-test-volume          │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   AttachTime: 2022-05-05T08:44:21.000Z                                  │
│   Device: /dev/sdf                                                      │
│   InstanceId: i-0f8f83b20feef2353                                       │
│   State: attached                                                       │
│   VolumeId: vol-08817c514528ac65f                                       │
│   DeleteOnTermination: false                                            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ EC2::VolumeAttachment │ vol-attachment::volume-test-volume::server-4-… │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::VolumeAttachment&quot; executed in 6s, 167 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VolumeAttachment from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: vol-attachment::volume-test-volume::server-4-test-volume          │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   AttachTime: 2022-05-05T08:44:21.000Z                                  │
│   Device: /dev/sdf                                                      │
│   InstanceId: i-0f8f83b20feef2353                                       │
│   State: attached                                                       │
│   VolumeId: vol-08817c514528ac65f                                       │
│   DeleteOnTermination: false                                            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ EC2::VolumeAttachment │ vol-attachment::volume-test-volume::server-4-… │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::VolumeAttachment" executed in 6s, 167 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
