// docs/Providers/AWS/resources/EC2/LaunchTemplate.md
var frontmatter = {
	"id": "LaunchTemplate",
	"title": "Launch Template"
};
var toc = { "children": [
	{
		"value": "Example Code",
		"id": "example-code",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="launch-template">Launch Template</h1>
<p>Manages an EC2 <a href="https://console.aws.amazon.com/ec2/v2/home?#LaunchTemplates:">Launch Template</a></p>
<h2 id="example-code">Example Code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LaunchTemplate&quot;,
    group: &quot;EC2&quot;,
    name: &quot;lt-ec2-micro&quot;,
    properties: ({}) => ({
      LaunchTemplateData: {
        InstanceType: &quot;t2.micro&quot;,
        UserData:
          &quot;#!/bin/sh\\nyum update -y\\namazon-linux-extras install docker\\nservice docker start\\nusermod -a -G docker ec2-user\\nchkconfig docker on&quot;,
        Image: {
          Description: &quot;Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      keyPair: &quot;kp-ecs&quot;,
      iamInstanceProfile: &quot;role-ecs&quot;,
      securityGroups: [&quot;sg::Vpc::EcsSecurityGroup&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LaunchTemplate"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"lt-ec2-micro"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">LaunchTemplateData</span>: {
        <span class="hljs-title class_">InstanceType</span>: <span class="hljs-string">"t2.micro"</span>,
        <span class="hljs-title class_">UserData</span>:
          <span class="hljs-string">"#!/bin/sh\\nyum update -y\\namazon-linux-extras install docker\\nservice docker start\\nusermod -a -G docker ec2-user\\nchkconfig docker on"</span>,
        <span class="hljs-title class_">Image</span>: {
          <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">keyPair</span>: <span class="hljs-string">"kp-ecs"</span>,
      <span class="hljs-attr">iamInstanceProfile</span>: <span class="hljs-string">"role-ecs"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::Vpc::EcsSecurityGroup"</span>],
    }),
  },
];
</code></pre>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/LaunchTemplate/launchTemplate-simple">Launch Template simple</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ElasticLoadBalancingV2/load-balancer">ElasticLoadBalancingV2 Load Balancer</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EKS/eks-simple">EKS simple</a></p>
</li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createlaunchtemplatecommandinput.html">CreateLaunchTemplateCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="./KeyPair.md">EC2 KeyPair</a></li>
<li><a href="../IAM/InstanceProfile.md">IAM Instance Profile</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="../EKS/NodeGroup.md">EKS NodeGroup</a></li>
<li><a href="../AutoScaling/AutoScalingGroup.md">AutoScaling AutoScalingGroup</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t LaunchTemplate
" style="position: relative;">gc l -t LaunchTemplate
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::LaunchTemplate from aws                                        │
├───────────────────────────────────────────────────────────────────────┤
│ name: lt-ec2-micro                                                    │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   LaunchTemplateId: lt-00694c57ddcaf2863                              │
│   LaunchTemplateName: lt-ec2-micro                                    │
│   VersionNumber: 1                                                    │
│   CreateTime: 2022-05-08T21:31:02.000Z                                │
│   CreatedBy: arn:aws:iam::840541460064:root                           │
│   DefaultVersion: true                                                │
│   LaunchTemplateData:                                                 │
│     EbsOptimized: false                                               │
│     IamInstanceProfile:                                               │
│       Arn: arn:aws:iam::840541460064:instance-profile/role-ecs        │
│     ImageId: ami-02e136e904f3da870                                    │
│     InstanceType: t2.micro                                            │
│     KeyName: kp-ecs                                                   │
│     UserData: #!/bin/sh                                               │
│ yum update -y                                                         │
│ amazon-linux-extras install docker                                    │
│ service docker start                                                  │
│ usermod -a -G docker ec2-user                                         │
│ chkconfig docker on                                                   │
│     SecurityGroupIds:                                                 │
│       - &quot;sg-0cca8f23d8f2676ce&quot;                                        │
│     Image:                                                            │
│       Description: Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2   │
│   DefaultVersionNumber: 1                                             │
│   LatestVersionNumber: 1                                              │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: example-grucloud-ec2-launch-template                     │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: lt-ec2-micro                                             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├─────────────────────┬────────────────────────────────────────────────┤
│ EC2::LaunchTemplate │ lt-ec2-micro                                   │
└─────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t LaunchTemplate&quot; executed in 8s, 173 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::LaunchTemplate from aws                                        │
├───────────────────────────────────────────────────────────────────────┤
│ name: lt-ec2-micro                                                    │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   LaunchTemplateId: lt-00694c57ddcaf2863                              │
│   LaunchTemplateName: lt-ec2-micro                                    │
│   VersionNumber: 1                                                    │
│   CreateTime: 2022-05-08T21:31:02.000Z                                │
│   CreatedBy: arn:aws:iam::840541460064:root                           │
│   DefaultVersion: true                                                │
│   LaunchTemplateData:                                                 │
│     EbsOptimized: false                                               │
│     IamInstanceProfile:                                               │
│       Arn: arn:aws:iam::840541460064:instance-profile/role-ecs        │
│     ImageId: ami-02e136e904f3da870                                    │
│     InstanceType: t2.micro                                            │
│     KeyName: kp-ecs                                                   │
│     UserData: #!/bin/sh                                               │
│ yum update -y                                                         │
│ amazon-linux-extras install docker                                    │
│ service docker start                                                  │
│ usermod -a -G docker ec2-user                                         │
│ chkconfig docker on                                                   │
│     SecurityGroupIds:                                                 │
│       - "sg-0cca8f23d8f2676ce"                                        │
│     Image:                                                            │
│       Description: Amazon Linux 2 AMI 2.0.20211001.1 x86_64 HVM gp2   │
│   DefaultVersionNumber: 1                                             │
│   LatestVersionNumber: 1                                              │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: example-grucloud-ec2-launch-template                     │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: lt-ec2-micro                                             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├─────────────────────┬────────────────────────────────────────────────┤
│ EC2::LaunchTemplate │ lt-ec2-micro                                   │
└─────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t LaunchTemplate" executed in 8s, 173 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
