// docs/Providers/AWS/resources/ECS/CapacityProvider.md
var frontmatter = {
	"id": "CapacityProvider",
	"title": "CapacityProvider"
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="capacity-provider">CapacityProvider</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#/clusters">ECS Capacity Provider</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CapacityProvider&quot;,
    group: &quot;ECS&quot;,

    properties: () => ({
      name: &quot;cp&quot;,
      autoScalingGroupProvider: {
        managedScaling: {
          status: &quot;ENABLED&quot;,
          targetCapacity: 90,
          minimumScalingStepSize: 1,
          maximumScalingStepSize: 10000,
          instanceWarmupPeriod: 300,
        },
        managedTerminationProtection: &quot;DISABLED&quot;,
      },
    }),
    dependencies: () => ({
      autoScalingGroup: &quot;EcsInstanceAsg&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CapacityProvider"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECS"</span>,

    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"cp"</span>,
      <span class="hljs-attr">autoScalingGroupProvider</span>: {
        <span class="hljs-attr">managedScaling</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"ENABLED"</span>,
          <span class="hljs-attr">targetCapacity</span>: <span class="hljs-number">90</span>,
          <span class="hljs-attr">minimumScalingStepSize</span>: <span class="hljs-number">1</span>,
          <span class="hljs-attr">maximumScalingStepSize</span>: <span class="hljs-number">10000</span>,
          <span class="hljs-attr">instanceWarmupPeriod</span>: <span class="hljs-number">300</span>,
        },
        <span class="hljs-attr">managedTerminationProtection</span>: <span class="hljs-string">"DISABLED"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">autoScalingGroup</span>: <span class="hljs-string">"EcsInstanceAsg"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/createcapacityprovidercommandinput.html">CreateCapacityProviderCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../AutoScaling/AutoScalingGroup.md">AutoScalingGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">ECS Cluster</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/ecs-simple">Simple example</a></li>
</ul>
<h2 id="list">List</h2>
<p>The capacity providers can be filtered with the <em>CapacityProvider</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CapacityProvider
" style="position: relative;">gc l -t CapacityProvider
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 19/19
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 3 ECS::CapacityProvider from aws                                                     │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: cp                                                                             │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/cp       │
│   name: cp                                                                           │
│   status: ACTIVE                                                                     │
│   autoScalingGroupProvider:                                                          │
│     autoScalingGroupArn: arn:aws:autoscaling:eu-west-2:840541460064:autoScalingGrou… │
│     managedScaling:                                                                  │
│       status: ENABLED                                                                │
│       targetCapacity: 100                                                            │
│       minimumScalingStepSize: 1                                                      │
│       maximumScalingStepSize: 10000                                                  │
│       instanceWarmupPeriod: 300                                                      │
│     managedTerminationProtection: DISABLED                                           │
│   tags:                                                                              │
│     - key: gc-created-by-provider                                                    │
│       value: aws                                                                     │
│     - key: gc-managed-by                                                             │
│       value: grucloud                                                                │
│     - key: gc-project-name                                                           │
│       value: example-grucloud-ecs-simple                                             │
│     - key: gc-stage                                                                  │
│       value: dev                                                                     │
│     - key: Name                                                                      │
│       value: cp                                                                      │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: FARGATE                                                                        │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/FARGATE  │
│   name: FARGATE                                                                      │
│   status: ACTIVE                                                                     │
│   tags: []                                                                           │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: FARGATE_SPOT                                                                   │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/FARGATE… │
│   name: FARGATE_SPOT                                                                 │
│   status: ACTIVE                                                                     │
│   tags: []                                                                           │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├────────────────────────────────┬────────────────────────────────────────────────┤
│ ECS::CapacityProvider          │ cp                                             │
│                                │ FARGATE                                        │
│                                │ FARGATE_SPOT                                   │
└────────────────────────────────┴────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t CapacityProvider&quot; executed in 20s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 19/19
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 3 ECS::CapacityProvider from aws                                                     │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: cp                                                                             │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/cp       │
│   name: cp                                                                           │
│   status: ACTIVE                                                                     │
│   autoScalingGroupProvider:                                                          │
│     autoScalingGroupArn: arn:aws:autoscaling:eu-west-2:840541460064:autoScalingGrou… │
│     managedScaling:                                                                  │
│       status: ENABLED                                                                │
│       targetCapacity: 100                                                            │
│       minimumScalingStepSize: 1                                                      │
│       maximumScalingStepSize: 10000                                                  │
│       instanceWarmupPeriod: 300                                                      │
│     managedTerminationProtection: DISABLED                                           │
│   tags:                                                                              │
│     - key: gc-created-by-provider                                                    │
│       value: aws                                                                     │
│     - key: gc-managed-by                                                             │
│       value: grucloud                                                                │
│     - key: gc-project-name                                                           │
│       value: example-grucloud-ecs-simple                                             │
│     - key: gc-stage                                                                  │
│       value: dev                                                                     │
│     - key: Name                                                                      │
│       value: cp                                                                      │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: FARGATE                                                                        │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/FARGATE  │
│   name: FARGATE                                                                      │
│   status: ACTIVE                                                                     │
│   tags: []                                                                           │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: FARGATE_SPOT                                                                   │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   capacityProviderArn: arn:aws:ecs:eu-west-2:840541460064:capacity-provider/FARGATE… │
│   name: FARGATE_SPOT                                                                 │
│   status: ACTIVE                                                                     │
│   tags: []                                                                           │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                             │
├────────────────────────────────┬────────────────────────────────────────────────┤
│ ECS::CapacityProvider          │ cp                                             │
│                                │ FARGATE                                        │
│                                │ FARGATE_SPOT                                   │
└────────────────────────────────┴────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t CapacityProvider" executed in 20s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
