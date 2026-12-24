// docs/Providers/AWS/resources/Inspector2/Enabler.md
var frontmatter = {
	"id": "Enabler",
	"title": "Enabler"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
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
var contentHtml = `<h1 id="enabler">Enabler</h1>
<p>Enable the <a href="https://console.aws.amazon.com/inspector/v2/home?#/get-started">AWS Inspector2</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Enabler&quot;,
    group: &quot;Inspector2&quot;,
    properties: ({}) => ({
      resourceTypes: [&quot;EC2&quot;, &quot;ECR&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Enabler"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Inspector2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceTypes</span>: [<span class="hljs-string">"EC2"</span>, <span class="hljs-string">"ECR"</span>],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Inspector2/inspector2-simple">inspector2-simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-inspector2/interfaces/enablecommandinput.html">EnableCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Inspector2::Enabler
" style="position: relative;">gc l -t Inspector2::Enabler
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::Enabler from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   resourceTypes:                                                                  │
│     - &quot;EC2&quot;                                                                       │
│     - &quot;ECR&quot;                                                                       │
│   state:                                                                          │
│     status: ENABLED                                                               │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ Inspector2::Enabler │ default                                                    │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Inspector2::Enabler&quot; executed in 2s, 107 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::Enabler from aws                                                    │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   resourceTypes:                                                                  │
│     - "EC2"                                                                       │
│     - "ECR"                                                                       │
│   state:                                                                          │
│     status: ENABLED                                                               │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────┬────────────────────────────────────────────────────────────┤
│ Inspector2::Enabler │ default                                                    │
└─────────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Inspector2::Enabler" executed in 2s, 107 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
