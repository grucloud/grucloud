// docs/Providers/AWS/resources/EC2/Instance.md
var frontmatter = {
	"id": "EC2",
	"title": "Instance"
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
		"value": "Update",
		"id": "update",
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
var contentHtml = `<h1 id="instance">Instance</h1>
<p>Manages an EC2 instance resource, a.k.a virtual machine.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Instance&quot;,
    group: &quot;EC2&quot;,
    name: &quot;web-server-ec2-vpc&quot;,
    properties: ({ config }) => ({
      InstanceType: &quot;t2.micro&quot;,
      ImageId: &quot;ami-02e136e904f3da870&quot;,
      UserData:
        &quot;#!/bin/bash\\necho \\&quot;Mounting /dev/xvdf\\&quot;\\nwhile ! ls /dev/xvdf > /dev/null\\ndo \\n  sleep 1\\ndone\\nif [ \`file -s /dev/xvdf | cut -d ' ' -f 2\` = 'data' ]\\nthen\\n  echo \\&quot;Formatting /dev/xvdf\\&quot;\\n  mkfs.xfs /dev/xvdf\\nfi\\nmkdir -p /data\\nmount /dev/xvdf /data\\necho /dev/xvdf /data defaults,nofail 0 2 >> /etc/fstab\\n&quot;,
      Placement: {
        AvailabilityZone: \`\${config.region}a\`,
      },
    }),
    dependencies: () => ({
      subnet: &quot;subnet&quot;,
      keyPair: &quot;kp-ec2-vpc&quot;,
      eip: &quot;myip&quot;,
      securityGroups: [&quot;security-group&quot;],
      volumes: [&quot;volume&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Instance"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"web-server-ec2-vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">InstanceType</span>: <span class="hljs-string">"t2.micro"</span>,
      <span class="hljs-title class_">ImageId</span>: <span class="hljs-string">"ami-02e136e904f3da870"</span>,
      <span class="hljs-title class_">UserData</span>:
        <span class="hljs-string">"#!/bin/bash\\necho \\"Mounting /dev/xvdf\\"\\nwhile ! ls /dev/xvdf &gt; /dev/null\\ndo \\n  sleep 1\\ndone\\nif [ \`file -s /dev/xvdf | cut -d ' ' -f 2\` = 'data' ]\\nthen\\n  echo \\"Formatting /dev/xvdf\\"\\n  mkfs.xfs /dev/xvdf\\nfi\\nmkdir -p /data\\nmount /dev/xvdf /data\\necho /dev/xvdf /data defaults,nofail 0 2 &gt;&gt; /etc/fstab\\n"</span>,
      <span class="hljs-title class_">Placement</span>: {
        <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"subnet"</span>,
      <span class="hljs-attr">keyPair</span>: <span class="hljs-string">"kp-ec2-vpc"</span>,
      <span class="hljs-attr">eip</span>: <span class="hljs-string">"myip"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"security-group"</span>],
      <span class="hljs-attr">volumes</span>: [<span class="hljs-string">"volume"</span>],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Instance/ec2-simple">one ec2</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Instance/ec2">ec2 with elastic ip address, key pair</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/volume">attached an EBS volume</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">example with IAM</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Instance/ec2-vpc">full example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/LaunchTemplate/launchTemplate-simple">EC2 based launch template</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/LaunchTemplate/launchTemplate-sg">EC2 based launch template</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-EC2/Instanceinterfaces/runinstancescommandinput.html">RunInstancesCommandInput list</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./SecurityGroup.md">Security Group</a></li>
<li><a href="./Subnet.md">Subnet</a></li>
<li><a href="./KeyPair.md">Key Pair</a></li>
<li><a href="./Image.md">Image</a></li>
<li><a href="./LaunchTemplate.md">Launch Template</a></li>
<li><a href="./PlacementGroup.md">Placement Group</a></li>
<li><a href="../IAM/InstanceProfile.md">Iam Instance Profile</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch Metric Alarm</a></li>
<li><a href="./ElasticIpAddressAssociation.md">EC2 Elastic IpAddress Association</a></li>
<li><a href="./Route.md">EC2 Route</a></li>
<li><a href="./VolumeAttachment.md">EC2 Volume Attachment</a></li>
<li><a href="../GlobalAccelerator/EndpointGroup.md">GlobalAccelerator Endpoint Group</a></li>
</ul>
<h3 id="update">Update</h3>
<p>There are 2 kind of update depending on the attribute to modify:</p>
<ul>
<li><code>Stop and Start</code>: The instance is stopped, the attribute is changed, the instance is started.</li>
<li><code>Destroy and Create</code>: The instance is destroyed and created with the new attributes.</li>
</ul>
<table>
<thead>
<tr>
<th>Attribute</th>
<th align="center">Description</th>
<th align="right">Update Kind</th>
</tr>
</thead>
<tbody>
<tr>
<td>ImageId</td>
<td align="center">The Amazon Managed Image Id</td>
<td align="right">Destroy &amp; Create</td>
</tr>
<tr>
<td>InstanceType</td>
<td align="center">The Instance Type</td>
<td align="right">Stop &amp; Start</td>
</tr>
</tbody>
</table>
<h3 id="list">List</h3>
<p>Lsit all the ec2 instances with the <em>Instance</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Instance
" style="position: relative;">gc list -t Instance
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Instance from aws                                              │
├───────────────────────────────────────────────────────────────────────┤
│ name: web-server-ec2-vpc                                              │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AmiLaunchIndex: 0                                                   │
│   ImageId: ami-02e136e904f3da870                                      │
│   InstanceId: i-0f236430dd1c15b07                                     │
│   InstanceType: t2.micro                                              │
│   KeyName: kp-ec2-vpc                                                 │
│   LaunchTime: 2022-05-08T21:32:53.000Z                                │
│   Monitoring:                                                         │
│     State: disabled                                                   │
│   Placement:                                                          │
│     AvailabilityZone: us-east-1a                                      │
│     GroupName:                                                        │
│     Tenancy: default                                                  │
│   PrivateDnsName: ip-10-1-0-85.ec2.internal                           │
│   PrivateIpAddress: 10.1.0.85                                         │
│   ProductCodes: []                                                    │
│   PublicDnsName:                                                      │
│   PublicIpAddress: 54.86.208.126                                      │
│   State:                                                              │
│     Code: 16                                                          │
│     Name: running                                                     │
│   StateTransitionReason:                                              │
│   SubnetId: subnet-034c959cf24d3e1c3                                  │
│   VpcId: vpc-00ae007b28e4442da                                        │
│   Architecture: x86_64                                                │
│   BlockDeviceMappings:                                                │
│     - DeviceName: /dev/xvda                                           │
│       Ebs:                                                            │
│         AttachTime: 2022-05-08T21:32:54.000Z                          │
│         DeleteOnTermination: true                                     │
│         Status: attached                                              │
│         VolumeId: vol-08354bd10768baf85                               │
│     - DeviceName: /dev/sdf                                            │
│       Ebs:                                                            │
│         AttachTime: 2022-05-08T21:33:36.000Z                          │
│         DeleteOnTermination: false                                    │
│         Status: attached                                              │
│         VolumeId: vol-0ee2c386eb698a709                               │
│   ClientToken: b16ad466-702f-49ce-97a0-75ddd50c7356                   │
│   EbsOptimized: false                                                 │
│   EnaSupport: true                                                    │
│   Hypervisor: xen                                                     │
│   NetworkInterfaces:                                                  │
│     - Association:                                                    │
│         IpOwnerId: 840541460064                                       │
│         PublicDnsName:                                                │
│         PublicIp: 54.86.208.126                                       │
│       Attachment:                                                     │
│         AttachTime: 2022-05-08T21:32:53.000Z                          │
│         AttachmentId: eni-attach-0c325297c93dde25f                    │
│         DeleteOnTermination: true                                     │
│         DeviceIndex: 0                                                │
│         Status: attached                                              │
│         NetworkCardIndex: 0                                           │
│       Description:                                                    │
│       Groups:                                                         │
│         - GroupName: security-group                                   │
│           GroupId: sg-06ff67cc5474ec7c7                               │
│       Ipv6Addresses: []                                               │
│       MacAddress: 0a:a8:bd:fa:21:55                                   │
│       NetworkInterfaceId: eni-09f268c1e60b38336                       │
│       OwnerId: 840541460064                                           │
│       PrivateIpAddress: 10.1.0.85                                     │
│       PrivateIpAddresses:                                             │
│         - Association:                                                │
│             IpOwnerId: 840541460064                                   │
│             PublicDnsName:                                            │
│             PublicIp: 54.86.208.126                                   │
│           Primary: true                                               │
│           PrivateIpAddress: 10.1.0.85                                 │
│       SourceDestCheck: true                                           │
│       Status: in-use                                                  │
│       SubnetId: subnet-034c959cf24d3e1c3                              │
│       VpcId: vpc-00ae007b28e4442da                                    │
│       InterfaceType: interface                                        │
│   RootDeviceName: /dev/xvda                                           │
│   RootDeviceType: ebs                                                 │
│   SecurityGroups:                                                     │
│     - GroupName: security-group                                       │
│       GroupId: sg-06ff67cc5474ec7c7                                   │
│   SourceDestCheck: true                                               │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: @grucloud/example-aws-ec2-vpc                            │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: web-server-ec2-vpc                                       │
│   VirtualizationType: hvm                                             │
│   CpuOptions:                                                         │
│     CoreCount: 1                                                      │
│     ThreadsPerCore: 1                                                 │
│   CapacityReservationSpecification:                                   │
│     CapacityReservationPreference: open                               │
│   HibernationOptions:                                                 │
│     Configured: false                                                 │
│   MetadataOptions:                                                    │
│     State: applied                                                    │
│     HttpTokens: optional                                              │
│     HttpPutResponseHopLimit: 1                                        │
│     HttpEndpoint: enabled                                             │
│     HttpProtocolIpv6: disabled                                        │
│     InstanceMetadataTags: disabled                                    │
│   EnclaveOptions:                                                     │
│     Enabled: false                                                    │
│   PlatformDetails: Linux/UNIX                                         │
│   UsageOperation: RunInstances                                        │
│   UsageOperationUpdateTime: 2022-05-08T21:32:53.000Z                  │
│   PrivateDnsNameOptions:                                              │
│     HostnameType: ip-name                                             │
│     EnableResourceNameDnsARecord: false                               │
│     EnableResourceNameDnsAAAARecord: false                            │
│   MaintenanceOptions:                                                 │
│     AutoRecovery: default                                             │
│   Image:                                                              │
│     Description: Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2     │
│   UserData: #!/bin/bash                                               │
│ echo &quot;Mounting /dev/xvdf&quot;                                             │
│ while ! ls /dev/xvdf > /dev/null                                      │
│ do                                                                    │
│   sleep 1                                                             │
│ done                                                                  │
│ if [ \`file -s /dev/xvdf | cut -d ' ' -f 2\` = 'data' ]                 │
│ then                                                                  │
│   echo &quot;Formatting /dev/xvdf&quot;                                         │
│   mkfs.xfs /dev/xvdf                                                  │
│ fi                                                                    │
│ mkdir -p /data                                                        │
│ mount /dev/xvdf /data                                                 │
│ echo /dev/xvdf /data defaults,nofail 0 2 >> /etc/fstab                │
│                                                                       │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────────┬──────────────────────────────────────────────────────┤
│ EC2::Instance │ web-server-ec2-vpc                                   │
└───────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Instance&quot; executed in 5s, 182 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Instance from aws                                              │
├───────────────────────────────────────────────────────────────────────┤
│ name: web-server-ec2-vpc                                              │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AmiLaunchIndex: 0                                                   │
│   ImageId: ami-02e136e904f3da870                                      │
│   InstanceId: i-0f236430dd1c15b07                                     │
│   InstanceType: t2.micro                                              │
│   KeyName: kp-ec2-vpc                                                 │
│   LaunchTime: 2022-05-08T21:32:53.000Z                                │
│   Monitoring:                                                         │
│     State: disabled                                                   │
│   Placement:                                                          │
│     AvailabilityZone: us-east-1a                                      │
│     GroupName:                                                        │
│     Tenancy: default                                                  │
│   PrivateDnsName: ip-10-1-0-85.ec2.internal                           │
│   PrivateIpAddress: 10.1.0.85                                         │
│   ProductCodes: []                                                    │
│   PublicDnsName:                                                      │
│   PublicIpAddress: 54.86.208.126                                      │
│   State:                                                              │
│     Code: 16                                                          │
│     Name: running                                                     │
│   StateTransitionReason:                                              │
│   SubnetId: subnet-034c959cf24d3e1c3                                  │
│   VpcId: vpc-00ae007b28e4442da                                        │
│   Architecture: x86_64                                                │
│   BlockDeviceMappings:                                                │
│     - DeviceName: /dev/xvda                                           │
│       Ebs:                                                            │
│         AttachTime: 2022-05-08T21:32:54.000Z                          │
│         DeleteOnTermination: true                                     │
│         Status: attached                                              │
│         VolumeId: vol-08354bd10768baf85                               │
│     - DeviceName: /dev/sdf                                            │
│       Ebs:                                                            │
│         AttachTime: 2022-05-08T21:33:36.000Z                          │
│         DeleteOnTermination: false                                    │
│         Status: attached                                              │
│         VolumeId: vol-0ee2c386eb698a709                               │
│   ClientToken: b16ad466-702f-49ce-97a0-75ddd50c7356                   │
│   EbsOptimized: false                                                 │
│   EnaSupport: true                                                    │
│   Hypervisor: xen                                                     │
│   NetworkInterfaces:                                                  │
│     - Association:                                                    │
│         IpOwnerId: 840541460064                                       │
│         PublicDnsName:                                                │
│         PublicIp: 54.86.208.126                                       │
│       Attachment:                                                     │
│         AttachTime: 2022-05-08T21:32:53.000Z                          │
│         AttachmentId: eni-attach-0c325297c93dde25f                    │
│         DeleteOnTermination: true                                     │
│         DeviceIndex: 0                                                │
│         Status: attached                                              │
│         NetworkCardIndex: 0                                           │
│       Description:                                                    │
│       Groups:                                                         │
│         - GroupName: security-group                                   │
│           GroupId: sg-06ff67cc5474ec7c7                               │
│       Ipv6Addresses: []                                               │
│       MacAddress: 0a:a8:bd:fa:21:55                                   │
│       NetworkInterfaceId: eni-09f268c1e60b38336                       │
│       OwnerId: 840541460064                                           │
│       PrivateIpAddress: 10.1.0.85                                     │
│       PrivateIpAddresses:                                             │
│         - Association:                                                │
│             IpOwnerId: 840541460064                                   │
│             PublicDnsName:                                            │
│             PublicIp: 54.86.208.126                                   │
│           Primary: true                                               │
│           PrivateIpAddress: 10.1.0.85                                 │
│       SourceDestCheck: true                                           │
│       Status: in-use                                                  │
│       SubnetId: subnet-034c959cf24d3e1c3                              │
│       VpcId: vpc-00ae007b28e4442da                                    │
│       InterfaceType: interface                                        │
│   RootDeviceName: /dev/xvda                                           │
│   RootDeviceType: ebs                                                 │
│   SecurityGroups:                                                     │
│     - GroupName: security-group                                       │
│       GroupId: sg-06ff67cc5474ec7c7                                   │
│   SourceDestCheck: true                                               │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: @grucloud/example-aws-ec2-vpc                            │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: web-server-ec2-vpc                                       │
│   VirtualizationType: hvm                                             │
│   CpuOptions:                                                         │
│     CoreCount: 1                                                      │
│     ThreadsPerCore: 1                                                 │
│   CapacityReservationSpecification:                                   │
│     CapacityReservationPreference: open                               │
│   HibernationOptions:                                                 │
│     Configured: false                                                 │
│   MetadataOptions:                                                    │
│     State: applied                                                    │
│     HttpTokens: optional                                              │
│     HttpPutResponseHopLimit: 1                                        │
│     HttpEndpoint: enabled                                             │
│     HttpProtocolIpv6: disabled                                        │
│     InstanceMetadataTags: disabled                                    │
│   EnclaveOptions:                                                     │
│     Enabled: false                                                    │
│   PlatformDetails: Linux/UNIX                                         │
│   UsageOperation: RunInstances                                        │
│   UsageOperationUpdateTime: 2022-05-08T21:32:53.000Z                  │
│   PrivateDnsNameOptions:                                              │
│     HostnameType: ip-name                                             │
│     EnableResourceNameDnsARecord: false                               │
│     EnableResourceNameDnsAAAARecord: false                            │
│   MaintenanceOptions:                                                 │
│     AutoRecovery: default                                             │
│   Image:                                                              │
│     Description: Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2     │
│   UserData: #!/bin/bash                                               │
│ echo "Mounting /dev/xvdf"                                             │
│ while ! ls /dev/xvdf &gt; /dev/null                                      │
│ do                                                                    │
│   sleep 1                                                             │
│ done                                                                  │
│ if [ \`file -s /dev/xvdf | cut -d ' ' -f 2\` = 'data' ]                 │
│ then                                                                  │
│   echo "Formatting /dev/xvdf"                                         │
│   mkfs.xfs /dev/xvdf                                                  │
│ fi                                                                    │
│ mkdir -p /data                                                        │
│ mount /dev/xvdf /data                                                 │
│ echo /dev/xvdf /data defaults,nofail 0 2 &gt;&gt; /etc/fstab                │
│                                                                       │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────────┬──────────────────────────────────────────────────────┤
│ EC2::Instance │ web-server-ec2-vpc                                   │
└───────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Instance" executed in 5s, 182 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
