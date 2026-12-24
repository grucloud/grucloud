// docs/Providers/AWS/resources/MQ/Configuration.md
var frontmatter = {
	"id": "Configuration",
	"title": "Configuration"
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
var contentHtml = `<h1 id="configuration">Configuration</h1>
<p>Manages a <a href="https://console.aws.amazon.com/amazon-mq/home#/configurations">Amazon MQ Configuration</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Configuration&quot;,
    group: &quot;MSK&quot;,
    properties: ({}) => ({
      ServerProperties:
        &quot;auto.create.topics.enable=false\\ndefault.replication.factor=3\\nmin.insync.replicas=2\\nnum.io.threads=8\\nnum.network.threads=5\\nnum.partitions=1\\nnum.replica.fetchers=2\\nreplica.lag.time.max.ms=30000\\nsocket.receive.buffer.bytes=102400\\nsocket.request.max.bytes=104857600\\nsocket.send.buffer.bytes=102400\\nunclean.leader.election.enable=true\\nzookeeper.session.timeout.ms=18000\\n&quot;,
      Name: &quot;my-configuration&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Configuration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MSK"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ServerProperties</span>:
        <span class="hljs-string">"auto.create.topics.enable=false\\ndefault.replication.factor=3\\nmin.insync.replicas=2\\nnum.io.threads=8\\nnum.network.threads=5\\nnum.partitions=1\\nnum.replica.fetchers=2\\nreplica.lag.time.max.ms=30000\\nsocket.receive.buffer.bytes=102400\\nsocket.request.max.bytes=104857600\\nsocket.send.buffer.bytes=102400\\nunclean.leader.election.enable=true\\nzookeeper.session.timeout.ms=18000\\n"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-configuration"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-mq/interfaces/createconfigurationcommandinput.html">CreateConfigurationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/MQ/mq-simple">mq simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MQ::Configuration
" style="position: relative;">gc l -t MQ::Configuration
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
