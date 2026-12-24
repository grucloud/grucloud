// docs/Providers/AWS/resources/NetworkFirewall/LoggingConfiguration.md
var frontmatter = {
	"id": "LoggingConfiguration",
	"title": "Logging Configuration"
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
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="logging-configuration">Logging Configuration</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#NetworkFirewalls:">Network Firewall Logging Configuration</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LoggingConfiguration&quot;,
    group: &quot;NetworkFirewall&quot;,
    properties: ({}) => ({
      LoggingConfiguration: {
        LogDestinationConfigs: [
          {
            LogDestination: {
              logGroup: &quot;/aws/network-firewall/flows&quot;,
            },
            LogDestinationType: &quot;CloudWatchLogs&quot;,
            LogType: &quot;FLOW&quot;,
          },
          {
            LogDestination: {
              logGroup: &quot;/aws/network-firewall/alerts&quot;,
            },
            LogDestinationType: &quot;CloudWatchLogs&quot;,
            LogType: &quot;ALERT&quot;,
          },
        ],
      },
    }),
    dependencies: () => ({
      firewall: &quot;NetworkFirewall&quot;
      logGroups: [
        &quot;/aws/network-firewall/alerts&quot;,
        &quot;/aws/network-firewall/flows&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LoggingConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">LoggingConfiguration</span>: {
        <span class="hljs-title class_">LogDestinationConfigs</span>: [
          {
            <span class="hljs-title class_">LogDestination</span>: {
              <span class="hljs-attr">logGroup</span>: <span class="hljs-string">"/aws/network-firewall/flows"</span>,
            },
            <span class="hljs-title class_">LogDestinationType</span>: <span class="hljs-string">"CloudWatchLogs"</span>,
            <span class="hljs-title class_">LogType</span>: <span class="hljs-string">"FLOW"</span>,
          },
          {
            <span class="hljs-title class_">LogDestination</span>: {
              <span class="hljs-attr">logGroup</span>: <span class="hljs-string">"/aws/network-firewall/alerts"</span>,
            },
            <span class="hljs-title class_">LogDestinationType</span>: <span class="hljs-string">"CloudWatchLogs"</span>,
            <span class="hljs-title class_">LogType</span>: <span class="hljs-string">"ALERT"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">firewall</span>: <span class="hljs-string">"NetworkFirewall"</span>
      <span class="hljs-attr">logGroups</span>: [
        <span class="hljs-string">"/aws/network-firewall/alerts"</span>,
        <span class="hljs-string">"/aws/network-firewall/flows"</span>,
      ],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-network-firewall/interfaces/updateloggingconfigurationcommandinput.html">UpdateLoggingConfigurationCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Firewall.md">Firewall</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLog LogGroup</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkFirewall::LoggingConfiguration
" style="position: relative;">gc l -t NetworkFirewall::LoggingConfiguration
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::LoggingConfiguration from aws                           │
├────────────────────────────────────────────────────────────────────────────┤
│ name: NetworkFirewall                                                      │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   FirewallArn: arn:aws:network-firewall:us-east-1:840541460064:firewall/N… │
│   LoggingConfiguration:                                                    │
│     LogDestinationConfigs:                                                 │
│       - LogDestination:                                                    │
│           logGroup: /aws/network-firewall/flows                            │
│         LogDestinationType: CloudWatchLogs                                 │
│         LogType: FLOW                                                      │
│       - LogDestination:                                                    │
│           logGroup: /aws/network-firewall/alerts                           │
│         LogDestinationType: CloudWatchLogs                                 │
│         LogType: ALERT                                                     │
│   FirewallName: NetworkFirewall                                            │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├───────────────────────────────────────┬───────────────────────────────────┤
│ NetworkFirewall::LoggingConfiguration │ NetworkFirewall                   │
└───────────────────────────────────────┴───────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkFirewall::LoggingConfiguration&quot; executed in 8s, 169 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkFirewall::LoggingConfiguration from aws                           │
├────────────────────────────────────────────────────────────────────────────┤
│ name: NetworkFirewall                                                      │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   FirewallArn: arn:aws:network-firewall:us-east-1:840541460064:firewall/N… │
│   LoggingConfiguration:                                                    │
│     LogDestinationConfigs:                                                 │
│       - LogDestination:                                                    │
│           logGroup: /aws/network-firewall/flows                            │
│         LogDestinationType: CloudWatchLogs                                 │
│         LogType: FLOW                                                      │
│       - LogDestination:                                                    │
│           logGroup: /aws/network-firewall/alerts                           │
│         LogDestinationType: CloudWatchLogs                                 │
│         LogType: ALERT                                                     │
│   FirewallName: NetworkFirewall                                            │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├───────────────────────────────────────┬───────────────────────────────────┤
│ NetworkFirewall::LoggingConfiguration │ NetworkFirewall                   │
└───────────────────────────────────────┴───────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkFirewall::LoggingConfiguration" executed in 8s, 169 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
