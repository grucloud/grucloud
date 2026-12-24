// docs/Providers/AWS/resources/MSK/Configuration.md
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
<p>Manages a <a href="https://console.aws.amazon.com/msk/home#/configurations">MSK Cluster V2</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-kafka/interfaces/createconfigurationcommandinput.html">CreateConfigurationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../MSK/ClusterV2.md">MSK ClusterV2</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/MSK/msk-serverless">msk v2 simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MSK::Configuration
" style="position: relative;">gc l -t MSK::Configuration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 MSK::Configuration from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: my-configuration                                                        │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   Arn: arn:aws:kafka:us-east-1:840541460064:configuration/my-configuration/d… │
│   CreationTime: 2022-10-16T18:07:14.407Z                                      │
│   Revision: 1                                                                 │
│   ServerProperties: auto.create.topics.enable=false                           │
│ default.replication.factor=3                                                  │
│ min.insync.replicas=2                                                         │
│ num.io.threads=8                                                              │
│ num.network.threads=5                                                         │
│ num.partitions=1                                                              │
│ num.replica.fetchers=2                                                        │
│ replica.lag.time.max.ms=30000                                                 │
│ socket.receive.buffer.bytes=102400                                            │
│ socket.request.max.bytes=104857600                                            │
│ socket.send.buffer.bytes=102400                                               │
│ unclean.leader.election.enable=true                                           │
│ zookeeper.session.timeout.ms=18000                                            │
│                                                                               │
│   LatestRevision:                                                             │
│     CreationTime: 2022-10-16T18:07:14.407Z                                    │
│     Revision: 1                                                               │
│   Name: my-configuration                                                      │
│   State: ACTIVE                                                               │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├────────────────────┬─────────────────────────────────────────────────────────┤
│ MSK::Configuration │ my-configuration                                        │
└────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 MSK::Configuration from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: my-configuration                                                        │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   Arn: arn:aws:kafka:us-east-1:840541460064:configuration/my-configuration/d… │
│   CreationTime: 2022-10-16T18:07:14.407Z                                      │
│   Revision: 1                                                                 │
│   ServerProperties: auto.create.topics.enable=false                           │
│ default.replication.factor=3                                                  │
│ min.insync.replicas=2                                                         │
│ num.io.threads=8                                                              │
│ num.network.threads=5                                                         │
│ num.partitions=1                                                              │
│ num.replica.fetchers=2                                                        │
│ replica.lag.time.max.ms=30000                                                 │
│ socket.receive.buffer.bytes=102400                                            │
│ socket.request.max.bytes=104857600                                            │
│ socket.send.buffer.bytes=102400                                               │
│ unclean.leader.election.enable=true                                           │
│ zookeeper.session.timeout.ms=18000                                            │
│                                                                               │
│   LatestRevision:                                                             │
│     CreationTime: 2022-10-16T18:07:14.407Z                                    │
│     Revision: 1                                                               │
│   Name: my-configuration                                                      │
│   State: ACTIVE                                                               │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├────────────────────┬─────────────────────────────────────────────────────────┤
│ MSK::Configuration │ my-configuration                                        │
└────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
