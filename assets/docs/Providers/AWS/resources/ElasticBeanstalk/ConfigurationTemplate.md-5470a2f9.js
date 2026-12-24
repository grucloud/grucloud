// docs/Providers/AWS/resources/ElasticBeanstalk/ConfigurationTemplate.md
var frontmatter = {
	"id": "ConfigurationTemplate",
	"title": "Configuration Template"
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
var contentHtml = `<h1 id="configuration-template">Configuration Template</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticbeanstalk/home#/">ElasticBeanstalk Configuration Template</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elastic-beanstalk/interfaces/createconfigurationtemplatecommandinput.html">CreateConfigurationTemplateCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">ElasticBeanstalk Application</a></li>
<li><a href="./Environment.md">ElasticBeanstalk Environment</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElasticBeanstalk/elasticbeanstalk-simple">elasticache simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElasticBeanstalk::ConfigurationTemplate
" style="position: relative;">gc l -t ElasticBeanstalk::ConfigurationTemplate
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
