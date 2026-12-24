// docs/Providers/AWS/resources/AutoScaling/AutoScalingGroup.md
var frontmatter = {
	"id": "AutoScalingGroup",
	"title": "AutoScaling Group"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
	},
	{
		"value": "Links",
		"id": "links",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="auto-scaling-group">AutoScaling Group</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ec2autoscaling/home">AWS Auto Scaling group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<p>Create an AutoScaling Group given 2 subnets and a launch template:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AutoScalingGroup&quot;,
    group: &quot;AutoScaling&quot;,
    name: &quot;asg-ng-1&quot;,
    properties: ({}) => ({
      MinSize: 1,
      MaxSize: 1,
      DesiredCapacity: 1,
      HealthCheckGracePeriod: 15,
    }),
    dependencies: () => ({
      subnets: [&quot;SubnetPublicUSEAST1D&quot;, &quot;SubnetPublicUSEAST1F&quot;],
      launchTemplate: &quot;lt-ec2-micro&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AutoScalingGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AutoScaling"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"asg-ng-1"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">MinSize</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">MaxSize</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">DesiredCapacity</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">HealthCheckGracePeriod</span>: <span class="hljs-number">15</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"SubnetPublicUSEAST1D"</span>, <span class="hljs-string">"SubnetPublicUSEAST1F"</span>],
      <span class="hljs-attr">launchTemplate</span>: <span class="hljs-string">"lt-ec2-micro"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-auto-scaling/interfaces/createautoscalinggroupcommandinput.html">CreateAutoScalingGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="./LaunchConfiguration.md">Launch Configuration</a> or <a href="../EC2/LaunchTemplate.md">Launch Template</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./AutoScalingAttachment.md">AutoScalingAttachment</a></li>
<li><a href="../EKS/NodeGroup.md">EKS NodeGroup</a></li>
<li><a href="../ECS/CapacityProvider.md">ECS CapacityProvider</a></li>
<li><a href="../Route53RecoveryReadiness/ResourceSet.md">Route53RecoveryReadiness ResourceSet</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AutoScaling/autoScalingGroup">AutoScaling Group example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElasticLoadBalancingV2/load-balancer">AutoScalingGroup attached to a load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-load-balancer">AutoScaling Group in EKS</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/ecs-simple">AutoScaling Group in ECS with Launch Configuration</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-samples/aws-route53-recovery-control-config">aws-samples/aws-route53-recovery-control-config</a></li>
</ul>
<h2 id="list">List</h2>
<p>The auto-scaling groups can be filtered with the <em>AutoScalingGroup</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t AutoScalingGroup
" style="position: relative;">gc l -t AutoScalingGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 18/18
┌────────────────────────────────────────────────────────────────┐
│ 1 autoscaling::AutoScalingGroup from aws                       │
├────────────────────────────────────────────────────────────────┤
│ name: asg                                                      │
│ managedByUs: Yes                                               │
│ live:                                                          │
│   AutoScalingGroupName: asg                                    │
│   AutoScalingGroupARN: arn:aws:autoscaling:eu-west-2:84054146… │
│   LaunchTemplate:                                              │
│     LaunchTemplateId: lt-0753d0ca24696f478                     │
│     LaunchTemplateName: lt-ec2-micro                           │
│   MinSize: 1                                                   │
│   MaxSize: 1                                                   │
│   DesiredCapacity: 1                                           │
│   DefaultCooldown: 300                                         │
│   AvailabilityZones:                                           │
│     - &quot;eu-west-2a&quot;                                             │
│     - &quot;eu-west-2b&quot;                                             │
│   LoadBalancerNames: []                                        │
│   TargetGroupARNs: []                                          │
│   HealthCheckType: EC2                                         │
│   HealthCheckGracePeriod: 300                                  │
│   Instances:                                                   │
│     - InstanceId: i-02e65188be5a2caa9                          │
│       InstanceType: t2.micro                                   │
│       AvailabilityZone: eu-west-2b                             │
│       LifecycleState: Pending                                  │
│       HealthStatus: Healthy                                    │
│       LaunchTemplate:                                          │
│         LaunchTemplateId: lt-0753d0ca24696f478                 │
│         LaunchTemplateName: lt-ec2-micro                       │
│         Version: 1                                             │
│       ProtectedFromScaleIn: false                              │
│   CreatedTime: 2021-08-27T17:17:37.549Z                        │
│   SuspendedProcesses: []                                       │
│   VPCZoneIdentifier: subnet-0904117fc234a5151,subnet-0e2c4739… │
│   EnabledMetrics: []                                           │
│   Tags:                                                        │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-created-by-provider                              │
│       Value: aws                                               │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-managed-by                                       │
│       Value: grucloud                                          │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-project-name                                     │
│       Value: example-grucloud-autoscaling-group                │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-stage                                            │
│       Value: dev                                               │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: Name                                                │
│       Value: asg                                               │
│       PropagateAtLaunch: true                                  │
│   TerminationPolicies:                                         │
│     - &quot;Default&quot;                                                │
│   NewInstancesProtectedFromScaleIn: false                      │
│   ServiceLinkedRoleARN: arn:aws:iam::840541460064:role/aws-se… │
│                                                                │
└────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├────────────────────────────────┬──────────────────────────┤
│ autoscaling::AutoScalingGroup  │ asg                      │
└────────────────────────────────┴──────────────────────────┘
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 18/18
┌────────────────────────────────────────────────────────────────┐
│ 1 autoscaling::AutoScalingGroup from aws                       │
├────────────────────────────────────────────────────────────────┤
│ name: asg                                                      │
│ managedByUs: Yes                                               │
│ live:                                                          │
│   AutoScalingGroupName: asg                                    │
│   AutoScalingGroupARN: arn:aws:autoscaling:eu-west-2:84054146… │
│   LaunchTemplate:                                              │
│     LaunchTemplateId: lt-0753d0ca24696f478                     │
│     LaunchTemplateName: lt-ec2-micro                           │
│   MinSize: 1                                                   │
│   MaxSize: 1                                                   │
│   DesiredCapacity: 1                                           │
│   DefaultCooldown: 300                                         │
│   AvailabilityZones:                                           │
│     - "eu-west-2a"                                             │
│     - "eu-west-2b"                                             │
│   LoadBalancerNames: []                                        │
│   TargetGroupARNs: []                                          │
│   HealthCheckType: EC2                                         │
│   HealthCheckGracePeriod: 300                                  │
│   Instances:                                                   │
│     - InstanceId: i-02e65188be5a2caa9                          │
│       InstanceType: t2.micro                                   │
│       AvailabilityZone: eu-west-2b                             │
│       LifecycleState: Pending                                  │
│       HealthStatus: Healthy                                    │
│       LaunchTemplate:                                          │
│         LaunchTemplateId: lt-0753d0ca24696f478                 │
│         LaunchTemplateName: lt-ec2-micro                       │
│         Version: 1                                             │
│       ProtectedFromScaleIn: false                              │
│   CreatedTime: 2021-08-27T17:17:37.549Z                        │
│   SuspendedProcesses: []                                       │
│   VPCZoneIdentifier: subnet-0904117fc234a5151,subnet-0e2c4739… │
│   EnabledMetrics: []                                           │
│   Tags:                                                        │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-created-by-provider                              │
│       Value: aws                                               │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-managed-by                                       │
│       Value: grucloud                                          │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-project-name                                     │
│       Value: example-grucloud-autoscaling-group                │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: gc-stage                                            │
│       Value: dev                                               │
│       PropagateAtLaunch: true                                  │
│     - ResourceId: asg                                          │
│       ResourceType: auto-scaling-group                         │
│       Key: Name                                                │
│       Value: asg                                               │
│       PropagateAtLaunch: true                                  │
│   TerminationPolicies:                                         │
│     - "Default"                                                │
│   NewInstancesProtectedFromScaleIn: false                      │
│   ServiceLinkedRoleARN: arn:aws:iam::840541460064:role/aws-se… │
│                                                                │
└────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────┐
│ aws                                                       │
├────────────────────────────────┬──────────────────────────┤
│ autoscaling::AutoScalingGroup  │ asg                      │
└────────────────────────────────┴──────────────────────────┘
</code></pre>
<h2 id="links">Links</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroup.html">Auto Scaling Group user guide</a>.</li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
