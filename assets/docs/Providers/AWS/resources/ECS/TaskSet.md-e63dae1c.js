// docs/Providers/AWS/resources/ECS/TaskSet.md
var frontmatter = {
	"id": "TaskSet",
	"title": "Task Set"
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
var contentHtml = `<h1 id="task-set">Task Set</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#">ECS TaskSet</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [{}];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [{}];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/runtaskcommandinput.html">RunTaskCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Cluster.md">Cluster</a></li>
<li><a href="./Service.md">Service</a></li>
<li><a href="./TaskDefinition.md">TaskDefinition</a></li>
<li><a href="../ElasticLoadBalancingV2/TargetGroup.md">ElasticLoadBalancingV2 TargetGroup</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvent Target</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<h2 id="list">List</h2>
<p>The ECS task sets can be filtered with the <em>TaskSet</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t TaskSet
" style="position: relative;">gc l -t TaskSet
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
