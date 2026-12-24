// docs/Providers/AWS/resources/MemoryDB/ParameterGroup.md
var frontmatter = {
	"id": "ParameterGroup",
	"title": "ParameterGroup"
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
var contentHtml = `<h1 id="parameter-group">ParameterGroup</h1>
<p>Manages a <a href="https://console.aws.amazon.com/memorydb/home?#/parameter-groups">MemoryDB Parameter Group</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ParameterGroup&quot;,
    group: &quot;MemoryDB&quot;,
    properties: ({}) => ({
      Description: &quot; &quot;,
      Family: &quot;memorydb_redis6&quot;,
      Name: &quot;param-group&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ParameterGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MemoryDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">" "</span>,
      <span class="hljs-title class_">Family</span>: <span class="hljs-string">"memorydb_redis6"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"param-group"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/MemoryDB/memorydb-simple">memorydb simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-memorydb/interfaces/createparametergroupcommandinput.html">CreateParameterGroupCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">MemoryDB Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MemoryDB::ParameterGroup
" style="position: relative;">gc l -t MemoryDB::ParameterGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::ParameterGroup from aws                                      │
├──────────────────────────────────────────────────────────────────────────┤
│ name: default.memorydb-redis6                                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:parametergroup/default.m… │
│   Description: Default parameter group for memorydb_redis6               │
│   Family: memorydb_redis6                                                │
│   Name: default.memorydb-redis6                                          │
│   Tags: []                                                               │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: param-group                                                        │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:parametergroup/param-gro… │
│   Description:                                                           │
│   Family: memorydb_redis6                                                │
│   Name: param-group                                                      │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: param-group                                                 │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├──────────────────────────┬──────────────────────────────────────────────┤
│ MemoryDB::ParameterGroup │ default.memorydb-redis6                      │
│                          │ param-group                                  │
└──────────────────────────┴──────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t MemoryDB::ParameterGroup&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::ParameterGroup from aws                                      │
├──────────────────────────────────────────────────────────────────────────┤
│ name: default.memorydb-redis6                                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:parametergroup/default.m… │
│   Description: Default parameter group for memorydb_redis6               │
│   Family: memorydb_redis6                                                │
│   Name: default.memorydb-redis6                                          │
│   Tags: []                                                               │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: param-group                                                        │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:parametergroup/param-gro… │
│   Description:                                                           │
│   Family: memorydb_redis6                                                │
│   Name: param-group                                                      │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: param-group                                                 │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├──────────────────────────┬──────────────────────────────────────────────┤
│ MemoryDB::ParameterGroup │ default.memorydb-redis6                      │
│                          │ param-group                                  │
└──────────────────────────┴──────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t MemoryDB::ParameterGroup" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
