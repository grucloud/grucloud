// docs/Providers/AWS/resources/ElastiCache/CacheParameterGroup.md
var frontmatter = {
	"id": "CacheParameterGroup",
	"title": "CacheParameterGroup"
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
var contentHtml = `<h1 id="cache-parameter-group">CacheParameterGroup</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#/parameter-groups">ElastiCache Parameter Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CacheParameterGroup&quot;,
    group: &quot;ElastiCache&quot;,
    properties: ({}) => ({
      CacheParameterGroupName: &quot;my-parameter-group&quot;,
      CacheParameterGroupFamily: &quot;redis6.x&quot;,
      Description: &quot;My Parameter Group&quot;,
      Tags: [
        {
          Key: &quot;mykey&quot;,
          Value: &quot;myvalue&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CacheParameterGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElastiCache"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CacheParameterGroupName</span>: <span class="hljs-string">"my-parameter-group"</span>,
      <span class="hljs-title class_">CacheParameterGroupFamily</span>: <span class="hljs-string">"redis6.x"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"My Parameter Group"</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"mykey"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"myvalue"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createcacheparametergroupcommandinput.html">CreateCacheParameterGroupCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ElastiCache/CacheCluster.md">ElastiCache Cluster</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-memcached">elasticache memcached</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-redis">elasticache redis</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::CacheParameterGroup
" style="position: relative;">gc l -t ElastiCache::CacheParameterGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
