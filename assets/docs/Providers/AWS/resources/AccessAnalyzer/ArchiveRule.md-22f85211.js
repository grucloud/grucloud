// docs/Providers/AWS/resources/AccessAnalyzer/ArchiveRule.md
var frontmatter = {
	"id": "ArchiveRule",
	"title": "Archive Rule"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="archive-rule">Archive Rule</h1>
<p>Manages an <a href="https://console.aws.amazon.com/access-analyzer/home">IAM Access Analyzer Archive Rule</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ArchiveRule&quot;,
    group: &quot;AccessAnalyzer&quot;,
    properties: ({}) => ({
      filter: {
        isPublic: {
          eq: [&quot;false&quot;],
        },
      },
      ruleName: &quot;ArchiveRule-public&quot;,
    }),
    dependencies: ({}) => ({
      analyzer: &quot;ConsoleAnalyzer&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ArchiveRule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AccessAnalyzer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">filter</span>: {
        <span class="hljs-attr">isPublic</span>: {
          <span class="hljs-attr">eq</span>: [<span class="hljs-string">"false"</span>],
        },
      },
      <span class="hljs-attr">ruleName</span>: <span class="hljs-string">"ArchiveRule-public"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">analyzer</span>: <span class="hljs-string">"ConsoleAnalyzer"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-accessanalyzer/interfaces/createarchiverulecommandinput.html">CreateArchiveRuleCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AccessAnalyzer/accessanalyzer-simple">accessanalyzer-simple</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Analyzer.md">AcccessAnalyzer Analyzer</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AccessAnalyzer::ArchiveRule
" style="position: relative;">gc l -t AccessAnalyzer::ArchiveRule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AccessAnalyzer::ArchiveRule from aws                                   │
├──────────────────────────────────────────────────────────────────────────┤
│ name: ConsoleAnalyzer::ArchiveRule-public                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   createdAt: 2022-11-05T14:22:11.000Z                                    │
│   filter:                                                                │
│     isPublic:                                                            │
│       eq:                                                                │
│         - &quot;false&quot;                                                        │
│   ruleName: ArchiveRule-public                                           │
│   updatedAt: 2022-11-05T14:22:11.000Z                                    │
│   analyzerName: ConsoleAnalyzer                                          │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────┬───────────────────────────────────────────┤
│ AccessAnalyzer::ArchiveRule │ ConsoleAnalyzer::ArchiveRule-public       │
└─────────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AccessAnalyzer::ArchiveRule&quot; executed in 2s, 110 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AccessAnalyzer::ArchiveRule from aws                                   │
├──────────────────────────────────────────────────────────────────────────┤
│ name: ConsoleAnalyzer::ArchiveRule-public                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   createdAt: 2022-11-05T14:22:11.000Z                                    │
│   filter:                                                                │
│     isPublic:                                                            │
│       eq:                                                                │
│         - "false"                                                        │
│   ruleName: ArchiveRule-public                                           │
│   updatedAt: 2022-11-05T14:22:11.000Z                                    │
│   analyzerName: ConsoleAnalyzer                                          │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────┬───────────────────────────────────────────┤
│ AccessAnalyzer::ArchiveRule │ ConsoleAnalyzer::ArchiveRule-public       │
└─────────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AccessAnalyzer::ArchiveRule" executed in 2s, 110 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
