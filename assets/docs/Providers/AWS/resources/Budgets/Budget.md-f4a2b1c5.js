// docs/Providers/AWS/resources/Budgets/Budget.md
var frontmatter = {
	"id": "Budget",
	"title": "Budget"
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
var contentHtml = `<h1 id="budget">Budget</h1>
<p>Manages an <a href="https://console.aws.amazon.com/billing/home?&amp;skipRegion=true#/budgets/overview">AWS Budget</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Budget&quot;,
    group: &quot;Budgets&quot;,
    properties: ({}) => ({
      BudgetLimit: {
        Amount: &quot;15.0&quot;,
        Unit: &quot;USD&quot;,
      },
      BudgetName: &quot;budget&quot;,
      BudgetType: &quot;COST&quot;,
      CostTypes: {
        IncludeCredit: false,
        IncludeDiscount: true,
        IncludeOtherSubscription: true,
        IncludeRecurring: true,
        IncludeRefund: false,
        IncludeSubscription: true,
        IncludeSupport: true,
        IncludeTax: true,
        IncludeUpfront: true,
        UseAmortized: false,
        UseBlended: false,
      },
      TimePeriod: {
        End: &quot;2087-06-15T00:00:00.000Z&quot;,
        Start: &quot;2020-05-01T00:00:00.000Z&quot;,
      },
      TimeUnit: &quot;MONTHLY&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Budget"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Budgets"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">BudgetLimit</span>: {
        <span class="hljs-title class_">Amount</span>: <span class="hljs-string">"15.0"</span>,
        <span class="hljs-title class_">Unit</span>: <span class="hljs-string">"USD"</span>,
      },
      <span class="hljs-title class_">BudgetName</span>: <span class="hljs-string">"budget"</span>,
      <span class="hljs-title class_">BudgetType</span>: <span class="hljs-string">"COST"</span>,
      <span class="hljs-title class_">CostTypes</span>: {
        <span class="hljs-title class_">IncludeCredit</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">IncludeDiscount</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeOtherSubscription</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeRecurring</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeRefund</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">IncludeSubscription</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeSupport</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeTax</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">IncludeUpfront</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">UseAmortized</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">UseBlended</span>: <span class="hljs-literal">false</span>,
      },
      <span class="hljs-title class_">TimePeriod</span>: {
        <span class="hljs-title class_">End</span>: <span class="hljs-string">"2087-06-15T00:00:00.000Z"</span>,
        <span class="hljs-title class_">Start</span>: <span class="hljs-string">"2020-05-01T00:00:00.000Z"</span>,
      },
      <span class="hljs-title class_">TimeUnit</span>: <span class="hljs-string">"MONTHLY"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-budgets/interfaces/createbudgetcommandinput.html">CreateBudgetCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Budgets/budget-simple">budget simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Budgets::Budget
" style="position: relative;">gc l -t Budgets::Budget
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Budgets::Budget from aws                                               │
├──────────────────────────────────────────────────────────────────────────┤
│ name: budget                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   BudgetLimit:                                                           │
│     Amount: 15.0                                                         │
│     Unit: USD                                                            │
│   BudgetName: budget                                                     │
│   BudgetType: COST                                                       │
│   CalculatedSpend:                                                       │
│     ActualSpend:                                                         │
│       Amount: 31.6                                                       │
│       Unit: USD                                                          │
│     ForecastedSpend:                                                     │
│       Amount: 43.021                                                     │
│       Unit: USD                                                          │
│   CostFilters:                                                           │
│   CostTypes:                                                             │
│     IncludeCredit: false                                                 │
│     IncludeDiscount: true                                                │
│     IncludeOtherSubscription: true                                       │
│     IncludeRecurring: true                                               │
│     IncludeRefund: false                                                 │
│     IncludeSubscription: true                                            │
│     IncludeSupport: true                                                 │
│     IncludeTax: true                                                     │
│     IncludeUpfront: true                                                 │
│     UseAmortized: false                                                  │
│     UseBlended: false                                                    │
│   LastUpdatedTime: 2022-11-06T06:42:05.001Z                              │
│   TimePeriod:                                                            │
│     End: 2087-06-15T00:00:00.000Z                                        │
│     Start: 2020-05-01T00:00:00.000Z                                      │
│   TimeUnit: MONTHLY                                                      │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────┬───────────────────────────────────────────────────────┤
│ Budgets::Budget │ budget                                                │
└─────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Budgets::Budget&quot; executed in 3s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 Budgets::Budget from aws                                               │
├──────────────────────────────────────────────────────────────────────────┤
│ name: budget                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   BudgetLimit:                                                           │
│     Amount: 15.0                                                         │
│     Unit: USD                                                            │
│   BudgetName: budget                                                     │
│   BudgetType: COST                                                       │
│   CalculatedSpend:                                                       │
│     ActualSpend:                                                         │
│       Amount: 31.6                                                       │
│       Unit: USD                                                          │
│     ForecastedSpend:                                                     │
│       Amount: 43.021                                                     │
│       Unit: USD                                                          │
│   CostFilters:                                                           │
│   CostTypes:                                                             │
│     IncludeCredit: false                                                 │
│     IncludeDiscount: true                                                │
│     IncludeOtherSubscription: true                                       │
│     IncludeRecurring: true                                               │
│     IncludeRefund: false                                                 │
│     IncludeSubscription: true                                            │
│     IncludeSupport: true                                                 │
│     IncludeTax: true                                                     │
│     IncludeUpfront: true                                                 │
│     UseAmortized: false                                                  │
│     UseBlended: false                                                    │
│   LastUpdatedTime: 2022-11-06T06:42:05.001Z                              │
│   TimePeriod:                                                            │
│     End: 2087-06-15T00:00:00.000Z                                        │
│     Start: 2020-05-01T00:00:00.000Z                                      │
│   TimeUnit: MONTHLY                                                      │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────┬───────────────────────────────────────────────────────┤
│ Budgets::Budget │ budget                                                │
└─────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Budgets::Budget" executed in 3s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
