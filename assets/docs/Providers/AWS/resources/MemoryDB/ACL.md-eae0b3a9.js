// docs/Providers/AWS/resources/MemoryDB/ACL.md
var frontmatter = {
	"id": "ACL",
	"title": "ACL"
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
var contentHtml = `<h1 id="acl">ACL</h1>
<p>Manages a <a href="https://console.aws.amazon.com/memorydb/home?#/acls">MemoryDB ACL</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ACL&quot;,
    group: &quot;MemoryDB&quot;,
    properties: ({}) => ({
      Name: &quot;my-acl&quot;,
    }),
    dependencies: ({}) => ({
      users: [&quot;my-user&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ACL"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MemoryDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-acl"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">users</span>: [<span class="hljs-string">"my-user"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-memorydb/interfaces/createaclcommandinput.html">CreateACLCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./User.md">MemoryDB User</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">MemoryDB Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MemoryDB::ACL
" style="position: relative;">gc l -t MemoryDB::ACL
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::ACL from aws                                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-acl                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:acl/my-acl                │
│   Clusters:                                                              │
│     - &quot;my-cluster&quot;                                                       │
│   MinimumEngineVersion: 6.2                                              │
│   Name: my-acl                                                           │
│   Status: active                                                         │
│   UserNames:                                                             │
│     - &quot;my-user&quot;                                                          │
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
│       Value: my-acl                                                      │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: open-access                                                        │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:acl/open-access           │
│   Clusters: []                                                           │
│   MinimumEngineVersion: 6.2                                              │
│   Name: open-access                                                      │
│   Status: active                                                         │
│   UserNames:                                                             │
│     - &quot;default&quot;                                                          │
│   Tags: []                                                               │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────┬─────────────────────────────────────────────────────────┤
│ MemoryDB::ACL │ my-acl                                                  │
│               │ open-access                                             │
└───────────────┴─────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t MemoryDB::ACL&quot; executed in 3s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::ACL from aws                                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-acl                                                             │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:acl/my-acl                │
│   Clusters:                                                              │
│     - "my-cluster"                                                       │
│   MinimumEngineVersion: 6.2                                              │
│   Name: my-acl                                                           │
│   Status: active                                                         │
│   UserNames:                                                             │
│     - "my-user"                                                          │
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
│       Value: my-acl                                                      │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: open-access                                                        │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:acl/open-access           │
│   Clusters: []                                                           │
│   MinimumEngineVersion: 6.2                                              │
│   Name: open-access                                                      │
│   Status: active                                                         │
│   UserNames:                                                             │
│     - "default"                                                          │
│   Tags: []                                                               │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────┬─────────────────────────────────────────────────────────┤
│ MemoryDB::ACL │ my-acl                                                  │
│               │ open-access                                             │
└───────────────┴─────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t MemoryDB::ACL" executed in 3s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
