// docs/Providers/AWS/resources/ElastiCache/ReplicationGroup.md
var frontmatter = {
	"id": "ReplicationGroup",
	"title": "Replication Group"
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
var contentHtml = `<h1 id="replication-group">Replication Group</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#">ElastiCache Replication Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createreplicationgroupcommandinput.html">CreateReplicationGroupCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ElastiCache/GlobalReplicationGroup.md">ElastiCache Global Replication Group</a></li>
<li><a href="../ApplicationAutoScaling/Target.md">ApplicationAutoScaling Target</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-redis">elasticache redis</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::ReplicationGroup
" style="position: relative;">gc l -t ElastiCache::ReplicationGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
