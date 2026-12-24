// docs/Providers/AWS/resources/CloudWatch/MetricAlarm.md
var frontmatter = {
	"id": "MetricAlarm",
	"title": "Metric Alarm"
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="metric-alarm">Metric Alarm</h1>
<p>Manages an <a href="https://console.aws.amazon.com/cloudwatch/home?#alarmsV2:alarm">Cloud Watch Metric Alarm</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MetricAlarm&quot;,
    group: &quot;CloudWatch&quot;,
    properties: ({ config, getId }) => ({
      AlarmName: &quot;alarm-stop-ec2&quot;,
      AlarmActions: [
        \`arn:aws:swf:\${
          config.region
        }:\${config.accountId()}:action/actions/AWS_EC2.InstanceId.Reboot/1.0\`,
        \`arn:aws:sns:\${
          config.region
        }:\${config.accountId()}:Default_CloudWatch_Alarms_Topic\`,
      ],
      MetricName: &quot;CPUUtilization&quot;,
      Namespace: &quot;AWS/EC2&quot;,
      Statistic: &quot;Average&quot;,
      Dimensions: [
        {
          Name: &quot;InstanceId&quot;,
          Value: \`\${getId({
            type: &quot;Instance&quot;,
            group: &quot;EC2&quot;,
            name: &quot;ec2-for-alarm&quot;,
          })}\`,
        },
      ],
      Period: 300,
      EvaluationPeriods: 1,
      DatapointsToAlarm: 1,
      Threshold: 5,
      ComparisonOperator: &quot;LessThanOrEqualToThreshold&quot;,
      TreatMissingData: &quot;missing&quot;,
    }),
    dependencies: ({}) => ({
      snsTopic: &quot;Default_CloudWatch_Alarms_Topic&quot;,
      ec2Instance: &quot;ec2-for-alarm&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MetricAlarm"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config, getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">AlarmName</span>: <span class="hljs-string">"alarm-stop-ec2"</span>,
      <span class="hljs-title class_">AlarmActions</span>: [
        <span class="hljs-string">\`arn:aws:swf:<span class="hljs-subst">\${
          config.region
        }</span>:<span class="hljs-subst">\${config.accountId()}</span>:action/actions/AWS_EC2.InstanceId.Reboot/1.0\`</span>,
        <span class="hljs-string">\`arn:aws:sns:<span class="hljs-subst">\${
          config.region
        }</span>:<span class="hljs-subst">\${config.accountId()}</span>:Default_CloudWatch_Alarms_Topic\`</span>,
      ],
      <span class="hljs-title class_">MetricName</span>: <span class="hljs-string">"CPUUtilization"</span>,
      <span class="hljs-title class_">Namespace</span>: <span class="hljs-string">"AWS/EC2"</span>,
      <span class="hljs-title class_">Statistic</span>: <span class="hljs-string">"Average"</span>,
      <span class="hljs-title class_">Dimensions</span>: [
        {
          <span class="hljs-title class_">Name</span>: <span class="hljs-string">"InstanceId"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Instance"</span>,
            group: <span class="hljs-string">"EC2"</span>,
            name: <span class="hljs-string">"ec2-for-alarm"</span>,
          })}</span>\`</span>,
        },
      ],
      <span class="hljs-title class_">Period</span>: <span class="hljs-number">300</span>,
      <span class="hljs-title class_">EvaluationPeriods</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">DatapointsToAlarm</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">Threshold</span>: <span class="hljs-number">5</span>,
      <span class="hljs-title class_">ComparisonOperator</span>: <span class="hljs-string">"LessThanOrEqualToThreshold"</span>,
      <span class="hljs-title class_">TreatMissingData</span>: <span class="hljs-string">"missing"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">snsTopic</span>: <span class="hljs-string">"Default_CloudWatch_Alarms_Topic"</span>,
      <span class="hljs-attr">ec2Instance</span>: <span class="hljs-string">"ec2-for-alarm"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch/interfaces/putmetricalarmcommandinput.html">PutMetricMetricAlarmCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatch/alarm-stop-ec2">alarm-stop-ec2</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql-alarm">graphql-alarm</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
<li><a href="../AppSync/GraphqlApi.md">AppSync Graphql</a></li>
<li><a href="../ACM/Certificate.md">Certificate</a></li>
<li><a href="../EC2/Instance.md">EC2 Instance</a></li>
<li><a href="../Route53/HealthCheck.md">Route53 Health Check</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../AppConfig/Environment.md">AppConfig Environment</a></li>
</ul>
<h2 id="list">List</h2>
<p>The alarms can be filtered with the <em>CloudWatch::MetricAlarm</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatch::MetricAlarm
" style="position: relative;">gc l -t CloudWatch::MetricAlarm
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatch::MetricAlarm from aws                                    │
├───────────────────────────────────────────────────────────────────────┤
│ name: alarm-stop-ec2                                                  │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlarmName: alarm-stop-ec2                                           │
│   AlarmArn: arn:aws:cloudwatch:us-east-1:840541460064:alarm:alarm-st… │
│   AlarmConfigurationUpdatedTimestamp: 2022-07-05T08:44:04.405Z        │
│   ActionsEnabled: true                                                │
│   OKActions: []                                                       │
│   AlarmActions:                                                       │
│     - &quot;arn:aws:swf:us-east-1:840541460064:action/actions/AWS_EC2.Ins… │
│     - &quot;arn:aws:sns:us-east-1:840541460064:Default_CloudWatch_Alarms_… │
│   InsufficientDataActions: []                                         │
│   StateValue: INSUFFICIENT_DATA                                       │
│   StateReason: Unchecked: Initial alarm creation                      │
│   StateUpdatedTimestamp: 2022-07-05T08:43:25.699Z                     │
│   MetricName: CPUUtilization                                          │
│   Namespace: AWS/EC2                                                  │
│   Statistic: Average                                                  │
│   Dimensions:                                                         │
│     - Name: InstanceId                                                │
│       Value: i-0888ad1949ef52e16                                      │
│   Period: 300                                                         │
│   EvaluationPeriods: 1                                                │
│   DatapointsToAlarm: 1                                                │
│   Threshold: 5                                                        │
│   ComparisonOperator: LessThanOrEqualToThreshold                      │
│   TreatMissingData: missing                                           │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├─────────────────────────┬────────────────────────────────────────────┤
│ CloudWatch::MetricAlarm │ alarm-stop-ec2                             │
└─────────────────────────┴────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatch::MetricAlarm&quot; executed in 11s, 112 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatch::MetricAlarm from aws                                    │
├───────────────────────────────────────────────────────────────────────┤
│ name: alarm-stop-ec2                                                  │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlarmName: alarm-stop-ec2                                           │
│   AlarmArn: arn:aws:cloudwatch:us-east-1:840541460064:alarm:alarm-st… │
│   AlarmConfigurationUpdatedTimestamp: 2022-07-05T08:44:04.405Z        │
│   ActionsEnabled: true                                                │
│   OKActions: []                                                       │
│   AlarmActions:                                                       │
│     - "arn:aws:swf:us-east-1:840541460064:action/actions/AWS_EC2.Ins… │
│     - "arn:aws:sns:us-east-1:840541460064:Default_CloudWatch_Alarms_… │
│   InsufficientDataActions: []                                         │
│   StateValue: INSUFFICIENT_DATA                                       │
│   StateReason: Unchecked: Initial alarm creation                      │
│   StateUpdatedTimestamp: 2022-07-05T08:43:25.699Z                     │
│   MetricName: CPUUtilization                                          │
│   Namespace: AWS/EC2                                                  │
│   Statistic: Average                                                  │
│   Dimensions:                                                         │
│     - Name: InstanceId                                                │
│       Value: i-0888ad1949ef52e16                                      │
│   Period: 300                                                         │
│   EvaluationPeriods: 1                                                │
│   DatapointsToAlarm: 1                                                │
│   Threshold: 5                                                        │
│   ComparisonOperator: LessThanOrEqualToThreshold                      │
│   TreatMissingData: missing                                           │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├─────────────────────────┬────────────────────────────────────────────┤
│ CloudWatch::MetricAlarm │ alarm-stop-ec2                             │
└─────────────────────────┴────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatch::MetricAlarm" executed in 11s, 112 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
