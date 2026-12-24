// docs/Providers/AWS/resources/ECS/Task.md
var frontmatter = {
	"id": "Task",
	"title": "Task"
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
var contentHtml = `<h1 id="task">Task</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#">ECS Task</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [{}];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [{}];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/runtaskcommandinput.html">RunTaskCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvent Target</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<h2 id="list">List</h2>
<p>The ECS tasks can be filtered with the <em>Task</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Task
" style="position: relative;">gc l -t Task
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
