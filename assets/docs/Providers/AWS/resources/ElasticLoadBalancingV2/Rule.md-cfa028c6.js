// docs/Providers/AWS/resources/ElasticLoadBalancingV2/Rule.md
var frontmatter = {
	"id": "Rule",
	"title": "Rule"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": [{
			"value": "HTTP to HTTPS rule",
			"id": "http-to-https-rule",
			"level": 3,
			"children": []
		}, {
			"value": "Forward to target group based on a path pattern",
			"id": "forward-to-target-group-based-on-a-path-pattern",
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
		"value": "Source Code",
		"id": "source-code",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="rule">Rule</h1>
<p>Manage an <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">ELB Listener Rule</a>.</p>
<h2 id="example">Example</h2>
<h3 id="http-to-https-rule">HTTP to HTTPS rule</h3>
<p>Provide a rule to redirect HTTP traffic to HTTPS.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Rule&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Priority: &quot;1&quot;,
      Conditions: [
        {
          Field: &quot;path-pattern&quot;,
          Values: [&quot;/*&quot;],
        },
      ],
      Actions: [
        {
          Type: &quot;redirect&quot;,
          Order: 1,
          RedirectConfig: {
            Protocol: &quot;HTTPS&quot;,
            Port: &quot;443&quot;,
            Host: &quot;#{host}&quot;,
            Path: &quot;/#{path}&quot;,
            Query: &quot;#{query}&quot;,
            StatusCode: &quot;HTTP_301&quot;,
          },
        },
      ],
    }),
    dependencies: () => ({
      listener: &quot;listener::load-balancer::HTTP::80&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Rule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Priority</span>: <span class="hljs-string">"1"</span>,
      <span class="hljs-title class_">Conditions</span>: [
        {
          <span class="hljs-title class_">Field</span>: <span class="hljs-string">"path-pattern"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"/*"</span>],
        },
      ],
      <span class="hljs-title class_">Actions</span>: [
        {
          <span class="hljs-title class_">Type</span>: <span class="hljs-string">"redirect"</span>,
          <span class="hljs-title class_">Order</span>: <span class="hljs-number">1</span>,
          <span class="hljs-title class_">RedirectConfig</span>: {
            <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"HTTPS"</span>,
            <span class="hljs-title class_">Port</span>: <span class="hljs-string">"443"</span>,
            <span class="hljs-title class_">Host</span>: <span class="hljs-string">"#{host}"</span>,
            <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/#{path}"</span>,
            <span class="hljs-title class_">Query</span>: <span class="hljs-string">"#{query}"</span>,
            <span class="hljs-title class_">StatusCode</span>: <span class="hljs-string">"HTTP_301"</span>,
          },
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">listener</span>: <span class="hljs-string">"listener::load-balancer::HTTP::80"</span>,
    }),
  },
];
</code></pre>
<h3 id="forward-to-target-group-based-on-a-path-pattern">Forward to target group based on a path pattern</h3>
<p>Forward traffic matching <em>/api/</em> to the target group running the REST server.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Rule&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Priority: &quot;1&quot;,
      Conditions: [
        {
          Field: &quot;path-pattern&quot;,
          Values: [&quot;/api/*&quot;],
        },
      ],
    }),
    dependencies: () => ({
      listener: &quot;listener::load-balancer::HTTPS::443&quot;,
      targetGroup: &quot;target-group-rest&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Rule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Priority</span>: <span class="hljs-string">"1"</span>,
      <span class="hljs-title class_">Conditions</span>: [
        {
          <span class="hljs-title class_">Field</span>: <span class="hljs-string">"path-pattern"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"/api/*"</span>],
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">listener</span>: <span class="hljs-string">"listener::load-balancer::HTTPS::443"</span>,
      <span class="hljs-attr">targetGroup</span>: <span class="hljs-string">"target-group-rest"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elastic-load-balancing-v2/interfaces/createrulecommandinput.html">CreateRuleCommandInput</a></li>
</ul>
<h2 id="source-code">Source Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ElasticLoadBalancingV2/load-balancer/resources.js">Load Balancer</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Listener.md">Listener</a></li>
<li><a href="./TargetGroup.md">TargetGroup</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElasticLoadBalancingV2::Rule
" style="position: relative;">gc l -t ElasticLoadBalancingV2::Rule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 9/9
┌─────────────────────────────────────────────────────────────────────────────┐
│ 5 ElasticLoadBalancingV2::Rule from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-default-listener::load-balancer::HTTP::80::default               │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: default                                                         │
│   Conditions: []                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: true                                                           │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags: []                                                                  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-default-listener::load-balancer::HTTPS::443::default             │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: default                                                         │
│   Conditions: []                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: true                                                           │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags: []                                                                  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTP::80::1                            │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 1                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - &quot;/*&quot;                                                              │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - &quot;/*&quot;                                                            │
│   Actions:                                                                  │
│     - Type: redirect                                                        │
│       Order: 1                                                              │
│       RedirectConfig:                                                       │
│         Protocol: HTTPS                                                     │
│         Port: 443                                                           │
│         Host: #{host}                                                       │
│         Path: /#{path}                                                      │
│         Query: #{query}                                                     │
│         StatusCode: HTTP_301                                                │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTP::80::1                     │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTPS::443::1                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 1                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - &quot;/api/*&quot;                                                          │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - &quot;/api/*&quot;                                                        │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       Order: 1                                                              │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTPS::443::1                   │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTPS::443::2                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 2                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - &quot;/*&quot;                                                              │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - &quot;/*&quot;                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       Order: 1                                                              │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTPS::443::2                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────┬──────────────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::Rule │ rule-default-listener::load-balancer::HTTP::80::default      │
│             │ rule-default-listener::load-balancer::HTTPS::443::default    │
│             │ rule::listener::load-balancer::HTTP::80::1                   │
│             │ rule::listener::load-balancer::HTTPS::443::1                 │
│             │ rule::listener::load-balancer::HTTPS::443::2                 │
└─────────────┴──────────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command &quot;gc l -t ElasticLoadBalancingV2::Rule&quot; executed in 10s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 9/9
┌─────────────────────────────────────────────────────────────────────────────┐
│ 5 ElasticLoadBalancingV2::Rule from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-default-listener::load-balancer::HTTP::80::default               │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: default                                                         │
│   Conditions: []                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: true                                                           │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags: []                                                                  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-default-listener::load-balancer::HTTPS::443::default             │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: default                                                         │
│   Conditions: []                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: true                                                           │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags: []                                                                  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTP::80::1                            │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 1                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - "/*"                                                              │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - "/*"                                                            │
│   Actions:                                                                  │
│     - Type: redirect                                                        │
│       Order: 1                                                              │
│       RedirectConfig:                                                       │
│         Protocol: HTTPS                                                     │
│         Port: 443                                                           │
│         Host: #{host}                                                       │
│         Path: /#{path}                                                      │
│         Query: #{query}                                                     │
│         StatusCode: HTTP_301                                                │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTP::80::1                     │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTPS::443::1                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 1                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - "/api/*"                                                          │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - "/api/*"                                                        │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       Order: 1                                                              │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTPS::443::1                   │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule::listener::load-balancer::HTTPS::443::2                          │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   RuleArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listener-ru… │
│   Priority: 2                                                               │
│   Conditions:                                                               │
│     - Field: path-pattern                                                   │
│       Values:                                                               │
│         - "/*"                                                              │
│       PathPatternConfig:                                                    │
│         Values:                                                             │
│           - "/*"                                                            │
│   Actions:                                                                  │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       Order: 1                                                              │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   IsDefault: false                                                          │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: @grucloud/example-aws-elbv2-loadbalancer                       │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule::listener::load-balancer::HTTPS::443::2                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────┬──────────────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::Rule │ rule-default-listener::load-balancer::HTTP::80::default      │
│             │ rule-default-listener::load-balancer::HTTPS::443::default    │
│             │ rule::listener::load-balancer::HTTP::80::1                   │
│             │ rule::listener::load-balancer::HTTPS::443::1                 │
│             │ rule::listener::load-balancer::HTTPS::443::2                 │
└─────────────┴──────────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command "gc l -t ElasticLoadBalancingV2::Rule" executed in 10s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
