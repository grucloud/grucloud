// docs/Providers/AWS/resources/AccessAnalyzer/Analyzer.md
var frontmatter = {
	"id": "Analyzer",
	"title": "Analyzer"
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
		"value": "Used by",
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
var contentHtml = `<h1 id="analyzer">Analyzer</h1>
<p>Manages an <a href="https://console.aws.amazon.com/access-analyzer/home">IAM Access Analyzer</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Analyzer&quot;,
    group: &quot;AcessAnalyzer&quot;,
    properties: ({}) => ({
      analyzerName: &quot;ConsoleAnalyzer&quot;,
      type: &quot;ACCOUNT&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Analyzer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AcessAnalyzer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">analyzerName</span>: <span class="hljs-string">"ConsoleAnalyzer"</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">"ACCOUNT"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-accessanalyzer/interfaces/createanalyzercommandinput.html">CreateAnalyzerCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AccessAnalyzer/accessanalyzer-simple">accessanalyzer-simple</a></li>
</ul>
<h2 id="used-by">Used by</h2>
<ul>
<li><a href="./ArchiveRule.md">AcccessAnalyzer ArchiveRule</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AccessAnalyzer::Analyzer
" style="position: relative;">gc l -t AccessAnalyzer::Analyzer
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 AccessAnalyzer::Analyzer from aws                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: ConsoleAnalyzer                                                       │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   analyzerName: ConsoleAnalyzer                                             │
│   arn: arn:aws:access-analyzer:us-east-1:840541460064:analyzer/ConsoleAnal… │
│   createdAt: 2022-11-05T13:32:08.000Z                                       │
│   lastResourceAnalyzed: arn:aws:sns:us-east-1:840541460064:topic-elasticac… │
│   lastResourceAnalyzedAt: 2022-11-05T13:32:08.723Z                          │
│   status: ACTIVE                                                            │
│   tags:                                                                     │
│     gc-managed-by: grucloud                                                 │
│     gc-project-name: accessanalyzer-simple                                  │
│     gc-stage: dev                                                           │
│     gc-created-by-provider: aws                                             │
│     Name: ConsoleAnalyzer                                                   │
│   type: ACCOUNT                                                             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├──────────────────────────┬─────────────────────────────────────────────────┤
│ AccessAnalyzer::Analyzer │ ConsoleAnalyzer                                 │
└──────────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AccessAnalyzer::Analyzer&quot; executed in 3s, 110 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 AccessAnalyzer::Analyzer from aws                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: ConsoleAnalyzer                                                       │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   analyzerName: ConsoleAnalyzer                                             │
│   arn: arn:aws:access-analyzer:us-east-1:840541460064:analyzer/ConsoleAnal… │
│   createdAt: 2022-11-05T13:32:08.000Z                                       │
│   lastResourceAnalyzed: arn:aws:sns:us-east-1:840541460064:topic-elasticac… │
│   lastResourceAnalyzedAt: 2022-11-05T13:32:08.723Z                          │
│   status: ACTIVE                                                            │
│   tags:                                                                     │
│     gc-managed-by: grucloud                                                 │
│     gc-project-name: accessanalyzer-simple                                  │
│     gc-stage: dev                                                           │
│     gc-created-by-provider: aws                                             │
│     Name: ConsoleAnalyzer                                                   │
│   type: ACCOUNT                                                             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├──────────────────────────┬─────────────────────────────────────────────────┤
│ AccessAnalyzer::Analyzer │ ConsoleAnalyzer                                 │
└──────────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AccessAnalyzer::Analyzer" executed in 3s, 110 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
