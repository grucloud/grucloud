// docs/Providers/AWS/resources/EC2/Image.md
var frontmatter = {
	"id": "Image",
	"title": "AMI"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": [{
			"value": "EC2 running on Ubuntu 20.04",
			"id": "ec-2-running-on-ubuntu-20-04",
			"level": 3,
			"children": []
		}, {
			"value": "Amazon Linux 2",
			"id": "amazon-linux-2",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	},
	{
		"value": "AWS CLI",
		"id": "aws-cli",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ami">AMI</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html">Amazon Managed Image</a>.</p>
<h2 id="example">Example</h2>
<h3 id="ec-2-running-on-ubuntu-20-04">EC2 running on Ubuntu 20.04</h3>
<ul>
<li>Find the <em>Ubuntu Server 20.04 LTS</em> image running on <em>x86_64</em>.</li>
<li>Provides the image as an EC2 dependency.</li>
</ul>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;EC2&quot;,
    name: &quot;eip&quot;,
    readOnly: true,
    properties: () => ({
      Filters: [
        {
          Name: &quot;architecture&quot;,
          Values: [&quot;x86_64&quot;],
        },
        {
          Name: &quot;description&quot;,
          Values: [&quot;Canonical, Ubuntu, 20.04 LTS, amd64 focal*&quot;],
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"eip"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Filters</span>: [
        {
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"architecture"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"x86_64"</span>],
        },
        {
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"description"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"Canonical, Ubuntu, 20.04 LTS, amd64 focal*"</span>],
        },
      ],
    }),
  },
];
</code></pre>
<h3 id="amazon-linux-2">Amazon Linux 2</h3>
<p>Here is the Amazone Linux 2 image:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;EC2&quot;,
    name: &quot;eip&quot;,
    readOnly: true,
    properties: () => ({
      Filters: [
        {
          Name: &quot;architecture&quot;,
          Values: [&quot;x86_64&quot;],
        },
        {
          Name: &quot;description&quot;,
          Values: [&quot;Amazon Linux 2 AMI *&quot;],
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"eip"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Filters</span>: [
        {
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"architecture"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"x86_64"</span>],
        },
        {
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"description"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"Amazon Linux 2 AMI *"</span>],
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<p>The list of properties can be found in <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/describeimagescommandinput.html">DescribeImagesCommandInput</a></p>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2">simple example</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Instance.md">EC2</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List all of the images with the <em>Image</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Image
" style="position: relative;">gc l -t Image
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Image from aws                                                                                             │
├───────────────────────┬───────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name                  │ Data                                                                          │ Our  │
├───────────────────────┼───────────────────────────────────────────────────────────────────────────────┼──────┤
│ ami-0945843162c83c351 │ Architecture: x86_64                                                          │ NO   │
│                       │ CreationDate: 2020-12-04T00:11:02.000Z                                        │      │
│                       │ ImageId: ami-0945843162c83c351                                                │      │
│                       │ ImageLocation: aws-marketplace/Ubuntu Server 20.04 LTS-bc9ee367-938c-4032-b2… │      │
│                       │ ImageType: machine                                                            │      │
│                       │ Public: true                                                                  │      │
│                       │ OwnerId: 679593333241                                                         │      │
│                       │ PlatformDetails: Linux/UNIX                                                   │      │
│                       │ UsageOperation: RunInstances                                                  │      │
│                       │ ProductCodes:                                                                 │      │
│                       │   - ProductCodeId: b6066zavuglx3tvu52d5ikod2                                  │      │
│                       │     ProductCodeType: marketplace                                              │      │
│                       │ State: available                                                              │      │
│                       │ BlockDeviceMappings:                                                          │      │
│                       │   - DeviceName: /dev/sda1                                                     │      │
│                       │     Ebs:                                                                      │      │
│                       │       DeleteOnTermination: true                                               │      │
│                       │       SnapshotId: snap-02571452446eabf30                                      │      │
│                       │       VolumeSize: 8                                                           │      │
│                       │       VolumeType: gp2                                                         │      │
│                       │       Encrypted: false                                                        │      │
│                       │ Description: Ubuntu Server 20.04 LTS                                          │      │
│                       │ EnaSupport: true                                                              │      │
│                       │ Hypervisor: xen                                                               │      │
│                       │ ImageOwnerAlias: aws-marketplace                                              │      │
│                       │ Name: Ubuntu Server 20.04 LTS-bc9ee367-938c-4032-b257-5dd4abfe8e56-ami-0d86f… │      │
│                       │ RootDeviceName: /dev/sda1                                                     │      │
│                       │ RootDeviceType: ebs                                                           │      │
│                       │ SriovNetSupport: simple                                                       │      │
│                       │ Tags: []                                                                      │      │
│                       │ VirtualizationType: hvm                                                       │      │
│                       │                                                                               │      │
└───────────────────────┴───────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                         │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────────────┤
│ Image              │ ami-0945843162c83c351                                                                  │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Image&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Image from aws                                                                                             │
├───────────────────────┬───────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name                  │ Data                                                                          │ Our  │
├───────────────────────┼───────────────────────────────────────────────────────────────────────────────┼──────┤
│ ami-0945843162c83c351 │ Architecture: x86_64                                                          │ NO   │
│                       │ CreationDate: 2020-12-04T00:11:02.000Z                                        │      │
│                       │ ImageId: ami-0945843162c83c351                                                │      │
│                       │ ImageLocation: aws-marketplace/Ubuntu Server 20.04 LTS-bc9ee367-938c-4032-b2… │      │
│                       │ ImageType: machine                                                            │      │
│                       │ Public: true                                                                  │      │
│                       │ OwnerId: 679593333241                                                         │      │
│                       │ PlatformDetails: Linux/UNIX                                                   │      │
│                       │ UsageOperation: RunInstances                                                  │      │
│                       │ ProductCodes:                                                                 │      │
│                       │   - ProductCodeId: b6066zavuglx3tvu52d5ikod2                                  │      │
│                       │     ProductCodeType: marketplace                                              │      │
│                       │ State: available                                                              │      │
│                       │ BlockDeviceMappings:                                                          │      │
│                       │   - DeviceName: /dev/sda1                                                     │      │
│                       │     Ebs:                                                                      │      │
│                       │       DeleteOnTermination: true                                               │      │
│                       │       SnapshotId: snap-02571452446eabf30                                      │      │
│                       │       VolumeSize: 8                                                           │      │
│                       │       VolumeType: gp2                                                         │      │
│                       │       Encrypted: false                                                        │      │
│                       │ Description: Ubuntu Server 20.04 LTS                                          │      │
│                       │ EnaSupport: true                                                              │      │
│                       │ Hypervisor: xen                                                               │      │
│                       │ ImageOwnerAlias: aws-marketplace                                              │      │
│                       │ Name: Ubuntu Server 20.04 LTS-bc9ee367-938c-4032-b257-5dd4abfe8e56-ami-0d86f… │      │
│                       │ RootDeviceName: /dev/sda1                                                     │      │
│                       │ RootDeviceType: ebs                                                           │      │
│                       │ SriovNetSupport: simple                                                       │      │
│                       │ Tags: []                                                                      │      │
│                       │ VirtualizationType: hvm                                                       │      │
│                       │                                                                               │      │
└───────────────────────┴───────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                         │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────────────┤
│ Image              │ ami-0945843162c83c351                                                                  │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Image" executed in 2s
</code></pre>
<h2 id="aws-cli">AWS CLI</h2>
<p>You can fiddle the filters with the <code>aws cli</code> as well:</p>
<pre><code class="language-sh hljs" data-code="aws ec2 describe-images --filters &quot;Name=description,Values=Amazon Linux 2 AMI*&quot; &quot;Name=architecture,Values=x86_64&quot;
" style="position: relative;">aws ec2 describe-images --filters "Name=description,Values=Amazon Linux 2 AMI*" "Name=architecture,Values=x86_64"
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
