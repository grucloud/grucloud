// docs/Providers/AWS/resources/ElasticLoadBalancingV2/Listener.md
var frontmatter = {
	"id": "Listener",
	"title": "Listener"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": [{
			"value": "Http listener",
			"id": "http-listener",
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
var contentHtml = `<h1 id="listener">Listener</h1>
<p>Manage an <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">ELB Listener</a>.</p>
<h2 id="example">Example</h2>
<h3 id="http-listener">Http listener</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Listener&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Port: 80,
      Protocol: &quot;HTTP&quot;,
    }),
    dependencies: () => ({
      loadBalancer: &quot;load-balancer&quot;,
      targetGroup: &quot;target-group-web&quot;,
    }),
  },
  {
    type: &quot;Listener&quot;,
    group: &quot;ElasticLoadBalancingV2&quot;,
    properties: ({}) => ({
      Port: 443,
      Protocol: &quot;HTTPS&quot;,
    }),
    dependencies: () => ({
      loadBalancer: &quot;load-balancer&quot;,
      targetGroup: &quot;target-group-rest&quot;,
      certificate: &quot;grucloud.org&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Listener"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Port</span>: <span class="hljs-number">80</span>,
      <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"HTTP"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"load-balancer"</span>,
      <span class="hljs-attr">targetGroup</span>: <span class="hljs-string">"target-group-web"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Listener"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Port</span>: <span class="hljs-number">443</span>,
      <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"HTTPS"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"load-balancer"</span>,
      <span class="hljs-attr">targetGroup</span>: <span class="hljs-string">"target-group-rest"</span>,
      <span class="hljs-attr">certificate</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<p>The list of properties are defined in <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elastic-load-balancing-v2/interfaces/createlistenercommandinput.html">CreateListenerCommandInput</a></p>
<h2 id="source-code">Source Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ElasticLoadBalancingV2/load-balancer/resources.js">Load Balancer</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./LoadBalancer.md">LoadBalancer</a></li>
<li><a href="./TargetGroup.md">TargetGroup</a></li>
<li><a href="../ACM/Certificate.md">Certificate</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ApiGatewayV2/Integration.md">Api Gateway V2 Integration</a></li>
<li><a href="../CodeDeploy/DeploymentGroup.md">CodeDeploy DeploymentGroup</a></li>
<li><a href="../WAFv2/WebACLAssociation.md">WAFv2 WebACLAssociation</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Listener
" style="position: relative;">gc l -t Listener
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 8/8
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 ElasticLoadBalancingV2::Listener from aws                                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: listener::load-balancer::HTTP::80                                     │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:loa… │
│   Port: 80                                                                  │
│   Protocol: HTTP                                                            │
│   Certificates: []                                                          │
│   DefaultActions:                                                           │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   AlpnPolicy: []                                                            │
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
│       Value: listener::load-balancer::HTTP::80                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: listener::load-balancer::HTTPS::443                                   │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:loa… │
│   Port: 443                                                                 │
│   Protocol: HTTPS                                                           │
│   Certificates:                                                             │
│     - CertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/bc419… │
│   SslPolicy: ELBSecurityPolicy-2016-08                                      │
│   DefaultActions:                                                           │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   AlpnPolicy: []                                                            │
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
│       Value: listener::load-balancer::HTTPS::443                            │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────┬──────────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::Listener │ listener::load-balancer::HTTP::80                        │
│                 │ listener::load-balancer::HTTPS::443                      │
└─────────────────┴──────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t Listener&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 8/8
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 ElasticLoadBalancingV2::Listener from aws                                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: listener::load-balancer::HTTP::80                                     │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:loa… │
│   Port: 80                                                                  │
│   Protocol: HTTP                                                            │
│   Certificates: []                                                          │
│   DefaultActions:                                                           │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   AlpnPolicy: []                                                            │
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
│       Value: listener::load-balancer::HTTP::80                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: listener::load-balancer::HTTPS::443                                   │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   ListenerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:listene… │
│   LoadBalancerArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:loa… │
│   Port: 443                                                                 │
│   Protocol: HTTPS                                                           │
│   Certificates:                                                             │
│     - CertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/bc419… │
│   SslPolicy: ELBSecurityPolicy-2016-08                                      │
│   DefaultActions:                                                           │
│     - Type: forward                                                         │
│       TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:840541460064:… │
│       ForwardConfig:                                                        │
│         TargetGroups:                                                       │
│           - TargetGroupArn: arn:aws:elasticloadbalancing:us-east-1:8405414… │
│             Weight: 1                                                       │
│         TargetGroupStickinessConfig:                                        │
│           Enabled: false                                                    │
│   AlpnPolicy: []                                                            │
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
│       Value: listener::load-balancer::HTTPS::443                            │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├─────────────────┬──────────────────────────────────────────────────────────┤
│ ElasticLoadBalancingV2::Listener │ listener::load-balancer::HTTP::80                        │
│                 │ listener::load-balancer::HTTPS::443                      │
└─────────────────┴──────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t Listener" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
