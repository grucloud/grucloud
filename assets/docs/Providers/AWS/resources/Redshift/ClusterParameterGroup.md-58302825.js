// docs/Providers/AWS/resources/Redshift/ClusterParameterGroup.md
var frontmatter = {
	"id": "ClusterParameterGroup",
	"title": "Cluster Parameter Group"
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
var contentHtml = `<h1 id="cluster-parameter-group">Cluster Parameter Group</h1>
<p>Manages a <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html">Redshift Cluster Parameter Group</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClusterParameterGroup&quot;,
    group: &quot;Redshift&quot;,
    properties: ({}) => ({
      ParameterGroupName: &quot;group-1&quot;,
      ParameterGroupFamily: &quot;redshift-1.0&quot;,
      Description: &quot;group 1&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClusterParameterGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Redshift"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ParameterGroupName</span>: <span class="hljs-string">"group-1"</span>,
      <span class="hljs-title class_">ParameterGroupFamily</span>: <span class="hljs-string">"redshift-1.0"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"group 1"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Redshift/redshift-simple">redshift simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-redshift/interfaces/createclusterparametergroupcommandinput.html">CreateClusterParameterGroupCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">Redshift Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ClusterParameterGroup
" style="position: relative;">gc l -t ClusterParameterGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 2 Redshift::ClusterParameterGroup from aws                                        │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default.redshift-1.0                                                        │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   ParameterGroupName: default.redshift-1.0                                        │
│   ParameterGroupFamily: redshift-1.0                                              │
│   Description: Default parameter group for redshift-1.0                           │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: default.redshift-1.0                                                 │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: group-1                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ParameterGroupName: group-1                                                     │
│   ParameterGroupFamily: redshift-1.0                                              │
│   Description: group 1                                                            │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: group-1                                                              │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────────────────┬────────────────────────────────────────────────┤
│ Redshift::ClusterParameterGroup │ default.redshift-1.0                           │
│                                 │ group-1                                        │
└─────────────────────────────────┴────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t ClusterParameterGroup&quot; executed in 3s, 98 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 2 Redshift::ClusterParameterGroup from aws                                        │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default.redshift-1.0                                                        │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   ParameterGroupName: default.redshift-1.0                                        │
│   ParameterGroupFamily: redshift-1.0                                              │
│   Description: Default parameter group for redshift-1.0                           │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: default.redshift-1.0                                                 │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: group-1                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ParameterGroupName: group-1                                                     │
│   ParameterGroupFamily: redshift-1.0                                              │
│   Description: group 1                                                            │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: group-1                                                              │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────────────────────────┬────────────────────────────────────────────────┤
│ Redshift::ClusterParameterGroup │ default.redshift-1.0                           │
│                                 │ group-1                                        │
└─────────────────────────────────┴────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t ClusterParameterGroup" executed in 3s, 98 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
