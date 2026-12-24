// docs/Providers/AWS/resources/AutoScaling/LaunchConfiguration.md
var frontmatter = {
	"id": "LaunchConfiguration",
	"title": "Launch Configuration"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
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
		"value": "Used By",
		"id": "used-by",
		"level": 2,
		"children": []
	},
	{
		"value": "Example",
		"id": "example",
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
var contentHtml = `<h1 id="launch-configuration">Launch Configuration</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ec2/v2/home?#LaunchConfigurations">Launch Configuration</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LaunchConfiguration&quot;,
    group: &quot;AutoScaling&quot;,
    properties: ({}) => ({
      LaunchConfigurationName:
        &quot;amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7EVIS98IV&quot;,
      InstanceType: &quot;t2.small&quot;,
      ImageId: &quot;ami-0e43fd2a4ef14f476&quot;,
      UserData:
        'Content-Type: multipart/mixed; boundary=&quot;1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3&quot;\\nMIME-Version: 1.0\\n\\n--1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3\\nContent-Type: text/text/x-shellscript; charset=&quot;utf-8&quot;\\nMime-Version: 1.0\\n\\n\\n#!/bin/bash\\necho ECS_CLUSTER=my-cluster >> /etc/ecs/ecs.config\\necho \\'ECS_CONTAINER_INSTANCE_TAGS={&quot;my-tag&quot;:&quot;my-value&quot;}\\' >> /etc/ecs/ecs.config\\n--1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3--',
      InstanceMonitoring: {
        Enabled: true,
      },
      BlockDeviceMappings: [],
      EbsOptimized: false,
      AssociatePublicIpAddress: true,
    }),
    dependencies: () => ({
      instanceProfile:
        &quot;amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJBS99JRKVK&quot;,
      securityGroups: [&quot;EcsSecurityGroup&quot;],
    }),
  },
  {
    type: &quot;SecurityGroup&quot;,
    group: &quot;EC2&quot;,
    name: &quot;EcsSecurityGroup&quot;,
    properties: ({}) => ({
      Description: &quot;ECS Allowed Ports&quot;,
      Tags: [
        {
          Key: &quot;my-tag&quot;,
          Value: &quot;my-value&quot;,
        },
      ],
    }),
    dependencies: () => ({
      vpc: &quot;Vpc&quot;,
    }),
  },
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    name: &quot;amazon-ecs-cli-setup-my-cluster-EcsInstanceRole-14B4COKG08FT6&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;ec2.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
      Tags: [
        {
          Key: &quot;my-tag&quot;,
          Value: &quot;my-value&quot;,
        },
      ],
    }),
    dependencies: () => ({
      policies: [&quot;AmazonEC2ContainerServiceforEC2Role&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;AmazonEC2ContainerServiceforEC2Role&quot;,
    readOnly: true,
    properties: ({}) => ({
      Arn: &quot;arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role&quot;,
    }),
  },
  {
    type: &quot;InstanceProfile&quot;,
    group: &quot;IAM&quot;,
    name: &quot;amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJBS99JRKVK&quot;,
    dependencies: () => ({
      roles: [&quot;amazon-ecs-cli-setup-my-cluster-EcsInstanceRole-14B4COKG08FT6&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LaunchConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AutoScaling"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">LaunchConfigurationName</span>:
        <span class="hljs-string">"amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7EVIS98IV"</span>,
      <span class="hljs-title class_">InstanceType</span>: <span class="hljs-string">"t2.small"</span>,
      <span class="hljs-title class_">ImageId</span>: <span class="hljs-string">"ami-0e43fd2a4ef14f476"</span>,
      <span class="hljs-title class_">UserData</span>:
        <span class="hljs-string">'Content-Type: multipart/mixed; boundary="1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3"\\nMIME-Version: 1.0\\n\\n--1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3\\nContent-Type: text/text/x-shellscript; charset="utf-8"\\nMime-Version: 1.0\\n\\n\\n#!/bin/bash\\necho ECS_CLUSTER=my-cluster &gt;&gt; /etc/ecs/ecs.config\\necho \\'ECS_CONTAINER_INSTANCE_TAGS={"my-tag":"my-value"}\\' &gt;&gt; /etc/ecs/ecs.config\\n--1f15191e3fe7ebb2094282e32ea108217183e16f27f6e8aa0b886ee04ec3--'</span>,
      <span class="hljs-title class_">InstanceMonitoring</span>: {
        <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">true</span>,
      },
      <span class="hljs-title class_">BlockDeviceMappings</span>: [],
      <span class="hljs-title class_">EbsOptimized</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">AssociatePublicIpAddress</span>: <span class="hljs-literal">true</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">instanceProfile</span>:
        <span class="hljs-string">"amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJBS99JRKVK"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"EcsSecurityGroup"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SecurityGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"EcsSecurityGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"ECS Allowed Ports"</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"my-tag"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"my-value"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"Vpc"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"amazon-ecs-cli-setup-my-cluster-EcsInstanceRole-14B4COKG08FT6"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"ec2.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"my-tag"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"my-value"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"AmazonEC2ContainerServiceforEC2Role"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"AmazonEC2ContainerServiceforEC2Role"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Arn</span>: <span class="hljs-string">"arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"InstanceProfile"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJBS99JRKVK"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">roles</span>: [<span class="hljs-string">"amazon-ecs-cli-setup-my-cluster-EcsInstanceRole-14B4COKG08FT6"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-auto-scaling/interfaces/createlaunchconfigurationcommandinput.html">CreateLaunchConfigurationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/InstanceProfile.md">InstanceProfile</a></li>
<li><a href="../EC2/KeyPair.md">KeyPair</a></li>
<li><a href="../EC2/Image.md">Image</a></li>
<li><a href="../EC2/SecurityGroup.md">SecurityGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./AutoScalingGroup.md">AutoScaling Group</a></li>
</ul>
<h2 id="example">Example</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/ecs-simple">Simple ECS</a></li>
</ul>
<h2 id="list">List</h2>
<p>The Launch Configuration can be filtered with the <em>LaunchConfiguration</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types LaunchConfiguration
" style="position: relative;">gc list --types LaunchConfiguration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 9/9
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 AutoScaling::LaunchConfiguration from aws                                    │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7EVIS98IV               │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   LaunchConfigurationName: amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7… │
│   LaunchConfigurationARN: arn:aws:autoscaling:us-east-1:840541460064:launchCo… │
│   ImageId: ami-0e43fd2a4ef14f476                                               │
│   KeyName:                                                                     │
│   SecurityGroups:                                                              │
│     - &quot;sg-03502c1a2fb9d142d&quot;                                                   │
│   ClassicLinkVPCSecurityGroups: []                                             │
│   UserData: Q29udGVudC1UeXBlOiBtdWx0aXBhcnQvbWl4ZWQ7IGJvdW5kYXJ5PSIxZjE1MTkxZ… │
│   InstanceType: t2.small                                                       │
│   KernelId:                                                                    │
│   RamdiskId:                                                                   │
│   BlockDeviceMappings: []                                                      │
│   InstanceMonitoring:                                                          │
│     Enabled: true                                                              │
│   IamInstanceProfile: amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJB… │
│   CreatedTime: 2021-10-31T20:17:49.588Z                                        │
│   EbsOptimized: false                                                          │
│   AssociatePublicIpAddress: true                                               │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├──────────────────────────────────┬────────────────────────────────────────────┤
│ AutoScaling::LaunchConfiguration │ amazon-ecs-cli-setup-my-cluster-EcsInstan… │
└──────────────────────────────────┴────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t LaunchConfiguration&quot; executed in 7s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 9/9
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 AutoScaling::LaunchConfiguration from aws                                    │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7EVIS98IV               │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   LaunchConfigurationName: amazon-ecs-cli-setup-my-cluster-EcsInstanceLc-S7O7… │
│   LaunchConfigurationARN: arn:aws:autoscaling:us-east-1:840541460064:launchCo… │
│   ImageId: ami-0e43fd2a4ef14f476                                               │
│   KeyName:                                                                     │
│   SecurityGroups:                                                              │
│     - "sg-03502c1a2fb9d142d"                                                   │
│   ClassicLinkVPCSecurityGroups: []                                             │
│   UserData: Q29udGVudC1UeXBlOiBtdWx0aXBhcnQvbWl4ZWQ7IGJvdW5kYXJ5PSIxZjE1MTkxZ… │
│   InstanceType: t2.small                                                       │
│   KernelId:                                                                    │
│   RamdiskId:                                                                   │
│   BlockDeviceMappings: []                                                      │
│   InstanceMonitoring:                                                          │
│     Enabled: true                                                              │
│   IamInstanceProfile: amazon-ecs-cli-setup-my-cluster-EcsInstanceProfile-ESJB… │
│   CreatedTime: 2021-10-31T20:17:49.588Z                                        │
│   EbsOptimized: false                                                          │
│   AssociatePublicIpAddress: true                                               │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├──────────────────────────────────┬────────────────────────────────────────────┤
│ AutoScaling::LaunchConfiguration │ amazon-ecs-cli-setup-my-cluster-EcsInstan… │
└──────────────────────────────────┴────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t LaunchConfiguration" executed in 7s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
