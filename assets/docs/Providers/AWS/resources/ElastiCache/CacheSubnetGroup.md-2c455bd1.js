// docs/Providers/AWS/resources/ElastiCache/CacheSubnetGroup.md
var frontmatter = {
	"id": "CacheSubnetGroup",
	"title": "CacheSubnetGroup"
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
var contentHtml = `<h1 id="cache-subnet-group">CacheSubnetGroup</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#/subnet-groups">ElastiCache Subnet Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CacheSubnetGroup&quot;,
    group: &quot;ElastiCache&quot;,
    properties: ({}) => ({
      CacheSubnetGroupName: &quot;my-subnet-group&quot;,
      CacheSubnetGroupDescription: &quot; &quot;,
      Tags: [
        {
          Key: &quot;mykey&quot;,
          Value: &quot;myvalue&quot;,
        },
      ],
    }),
    dependencies: ({ config }) => ({
      subnets: [
        \`vpc::subnet-private1-\${config.region}a\`,
        \`vpc::subnet-private2-\${config.region}b\`,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CacheSubnetGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElastiCache"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CacheSubnetGroupName</span>: <span class="hljs-string">"my-subnet-group"</span>,
      <span class="hljs-title class_">CacheSubnetGroupDescription</span>: <span class="hljs-string">" "</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"mykey"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"myvalue"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">\`vpc::subnet-private1-<span class="hljs-subst">\${config.region}</span>a\`</span>,
        <span class="hljs-string">\`vpc::subnet-private2-<span class="hljs-subst">\${config.region}</span>b\`</span>,
      ],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createcachesubnetgroupcommandinput.html">CreateCacheSubnetGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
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
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::CacheSubnetGroup
" style="position: relative;">gc l -t ElastiCache::CacheSubnetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::CacheCacheSubnetGroup from aws                           │
├─────────────────────────────────────────────────────────────────────────┤
│ name: my-subnet-group                                                   │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   CacheSubnetGroupName: my-subnet-group                                 │
│   Description:                                                          │
│   VpcId: vpc-0ae280b8fe96edc95                                          │
│   Subnets:                                                              │
│     - SubnetIdentifier: subnet-00ae435e1fc642678                        │
│       SubnetAvailabilityZone:                                           │
│         Name: us-east-1a                                                │
│     - SubnetIdentifier: subnet-073fc60ec88752d10                        │
│       SubnetAvailabilityZone:                                           │
│         Name: us-east-1b                                                │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:subnetgroup:my-subne… │
│   Tags:                                                                 │
│     - Key: mykey                                                        │
│       Value: myvalue                                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────────┬───────────────────────────────────┤
│ ElastiCache::CacheCacheSubnetGroup │ my-subnet-group                   │
└────────────────────────────────────┴───────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ElastiCache::CacheCacheSubnetGroup&quot; executed in 8s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::CacheCacheSubnetGroup from aws                           │
├─────────────────────────────────────────────────────────────────────────┤
│ name: my-subnet-group                                                   │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   CacheSubnetGroupName: my-subnet-group                                 │
│   Description:                                                          │
│   VpcId: vpc-0ae280b8fe96edc95                                          │
│   Subnets:                                                              │
│     - SubnetIdentifier: subnet-00ae435e1fc642678                        │
│       SubnetAvailabilityZone:                                           │
│         Name: us-east-1a                                                │
│     - SubnetIdentifier: subnet-073fc60ec88752d10                        │
│       SubnetAvailabilityZone:                                           │
│         Name: us-east-1b                                                │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:subnetgroup:my-subne… │
│   Tags:                                                                 │
│     - Key: mykey                                                        │
│       Value: myvalue                                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────────┬───────────────────────────────────┤
│ ElastiCache::CacheCacheSubnetGroup │ my-subnet-group                   │
└────────────────────────────────────┴───────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ElastiCache::CacheCacheSubnetGroup" executed in 8s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
