// docs/Providers/AWS/resources/CloudWatch/Dashboard.md
var frontmatter = {
	"id": "Dashboard",
	"title": "Dashboard"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="dashboard">Dashboard</h1>
<p>Manages an <a href="https://console.aws.amazon.com/cloudwatch/home?#dashboards">Cloud Watch Dashboard</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Dashboard&quot;,
    group: &quot;CloudWatch&quot;,
    properties: ({}) => ({
      DashboardBody: {
        widgets: [
          {
            type: &quot;metric&quot;,
            x: 0,
            y: 15,
            width: 6,
            height: 6,
            properties: {
              view: &quot;timeSeries&quot;,
              stacked: false,
              metrics: [
                [
                  &quot;AWS/Billing&quot;,
                  &quot;EstimatedCharges&quot;,
                  &quot;Currency&quot;,
                  &quot;USD&quot;,
                  {
                    period: 21600,
                    stat: &quot;Maximum&quot;,
                  },
                ],
              ],
              region: &quot;us-east-1&quot;,
            },
          },
        ],
      },
      DashboardName: &quot;my-dashboard&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Dashboard"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DashboardBody</span>: {
        <span class="hljs-attr">widgets</span>: [
          {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"metric"</span>,
            <span class="hljs-attr">x</span>: <span class="hljs-number">0</span>,
            <span class="hljs-attr">y</span>: <span class="hljs-number">15</span>,
            <span class="hljs-attr">width</span>: <span class="hljs-number">6</span>,
            <span class="hljs-attr">height</span>: <span class="hljs-number">6</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">view</span>: <span class="hljs-string">"timeSeries"</span>,
              <span class="hljs-attr">stacked</span>: <span class="hljs-literal">false</span>,
              <span class="hljs-attr">metrics</span>: [
                [
                  <span class="hljs-string">"AWS/Billing"</span>,
                  <span class="hljs-string">"EstimatedCharges"</span>,
                  <span class="hljs-string">"Currency"</span>,
                  <span class="hljs-string">"USD"</span>,
                  {
                    <span class="hljs-attr">period</span>: <span class="hljs-number">21600</span>,
                    <span class="hljs-attr">stat</span>: <span class="hljs-string">"Maximum"</span>,
                  },
                ],
              ],
              <span class="hljs-attr">region</span>: <span class="hljs-string">"us-east-1"</span>,
            },
          },
        ],
      },
      <span class="hljs-title class_">DashboardName</span>: <span class="hljs-string">"my-dashboard"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch/interfaces/putdashboardcommandinput.html">PutDashboardCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatch/cloudwatch-dashboard">cloudwatch-dashboard</a></li>
</ul>
<h2 id="list">List</h2>
<p>The dashboard can be filtered with the <em>CloudWatch::Dashboard</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatch::Dashboard
" style="position: relative;">gc l -t CloudWatch::Dashboard
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatch::Dashboard from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: my-dashboard                                                      │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   DashboardArn: arn:aws:cloudwatch::840541460064:dashboard/my-dashboard │
│   DashboardBody:                                                        │
│     widgets:                                                            │
│       - type: metric                                                    │
│         x: 0                                                            │
│         y: 15                                                           │
│         width: 6                                                        │
│         height: 6                                                       │
│         properties:                                                     │
│           view: timeSeries                                              │
│           stacked: false                                                │
│           metrics:                                                      │
│             -                                                           │
│               - &quot;AWS/Billing&quot;                                           │
│               - &quot;EstimatedCharges&quot;                                      │
│               - &quot;Currency&quot;                                              │
│               - &quot;USD&quot;                                                   │
│               - period: 21600                                           │
│                 stat: Maximum                                           │
│           region: us-east-1                                             │
│   DashboardName: my-dashboard                                           │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ CloudWatch::Dashboard │ my-dashboard                                   │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatch::Dashboard&quot; executed in 3s, 101 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatch::Dashboard from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: my-dashboard                                                      │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   DashboardArn: arn:aws:cloudwatch::840541460064:dashboard/my-dashboard │
│   DashboardBody:                                                        │
│     widgets:                                                            │
│       - type: metric                                                    │
│         x: 0                                                            │
│         y: 15                                                           │
│         width: 6                                                        │
│         height: 6                                                       │
│         properties:                                                     │
│           view: timeSeries                                              │
│           stacked: false                                                │
│           metrics:                                                      │
│             -                                                           │
│               - "AWS/Billing"                                           │
│               - "EstimatedCharges"                                      │
│               - "Currency"                                              │
│               - "USD"                                                   │
│               - period: 21600                                           │
│                 stat: Maximum                                           │
│           region: us-east-1                                             │
│   DashboardName: my-dashboard                                           │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ CloudWatch::Dashboard │ my-dashboard                                   │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatch::Dashboard" executed in 3s, 101 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
