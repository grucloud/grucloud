// docs/Providers/AWS/resources/AutoScaling/AutoScalingAttachment.md
var frontmatter = {
	"id": "AutoScalingAttachment",
	"title": "AutoScaling Attachment"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="auto-scaling-attachment">AutoScaling Attachment</h1>
<p>Attach a TargetGroup to an AutoScalingGroup.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AutoScalingGroup&quot;,
    group: &quot;AutoScaling&quot;,
    name: &quot;asg-ng-1&quot;,
    readOnly: true,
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
  {
    type: &quot;AutoScalingAttachment&quot;,
    group: &quot;AutoScaling&quot;,
    dependencies: () => ({
      autoScalingGroup: &quot;asg-ng-1&quot;,
      targetGroup: &quot;target-group-rest&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AutoScalingGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AutoScaling"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"asg-ng-1"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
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
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AutoScalingAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AutoScaling"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">autoScalingGroup</span>: <span class="hljs-string">"asg-ng-1"</span>,
      <span class="hljs-attr">targetGroup</span>: <span class="hljs-string">"target-group-rest"</span>,
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./AutoScalingGroup.md">AutoScalingGroup</a></li>
<li><a href="../ElasticLoadBalancingV2/TargetGroup.md">ElasticLoadBalancingV2 TargetGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElasticLoadBalancingV2/load-balancer">AutoScalingGroup attached to a load balancer</a></li>
</ul>
<h2 id="list">List</h2>
<p>The autoscaling attachments can be filtered with the <em>AutoScalingAttachment</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t AutoScalingAttachment
" style="position: relative;">gc l -t AutoScalingAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 16/16
┌────────────────────────────────────────────────────────────────────────────────┐
│ 2 AutoScaling::AutoScalingAttachment from aws                                  │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: autoscaling-attachment::ag::target-group-rest                            │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   TargetGroupARN: arn:aws:elasticloadbalancing:us-east-1:840541460064:targetg… │
│   AutoScalingGroupName: ag                                                     │
│   AutoScalingGroupARN: arn:aws:autoscaling:us-east-1:840541460064:autoScaling… │
│                                                                                │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: autoscaling-attachment::ag::target-group-web                             │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   TargetGroupARN: arn:aws:elasticloadbalancing:us-east-1:840541460064:targetg… │
│   AutoScalingGroupName: ag                                                     │
│   AutoScalingGroupARN: arn:aws:autoscaling:us-east-1:840541460064:autoScaling… │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├────────────────────────────────────┬──────────────────────────────────────────┤
│ AutoScaling::AutoScalingAttachment │ autoscaling-attachment::ag::target-grou… │
│                                    │ autoscaling-attachment::ag::target-grou… │
└────────────────────────────────────┴──────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t AutoScalingAttachment&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 16/16
┌────────────────────────────────────────────────────────────────────────────────┐
│ 2 AutoScaling::AutoScalingAttachment from aws                                  │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: autoscaling-attachment::ag::target-group-rest                            │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   TargetGroupARN: arn:aws:elasticloadbalancing:us-east-1:840541460064:targetg… │
│   AutoScalingGroupName: ag                                                     │
│   AutoScalingGroupARN: arn:aws:autoscaling:us-east-1:840541460064:autoScaling… │
│                                                                                │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: autoscaling-attachment::ag::target-group-web                             │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   TargetGroupARN: arn:aws:elasticloadbalancing:us-east-1:840541460064:targetg… │
│   AutoScalingGroupName: ag                                                     │
│   AutoScalingGroupARN: arn:aws:autoscaling:us-east-1:840541460064:autoScaling… │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├────────────────────────────────────┬──────────────────────────────────────────┤
│ AutoScaling::AutoScalingAttachment │ autoscaling-attachment::ag::target-grou… │
│                                    │ autoscaling-attachment::ag::target-grou… │
└────────────────────────────────────┴──────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t AutoScalingAttachment" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
