// docs/Providers/AWS/resources/ElastiCache/UserGroup.md
var frontmatter = {
	"id": "UserGroup",
	"title": "UserGroup"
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
var contentHtml = `<h1 id="user-group">UserGroup</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#/user-groups">ElastiCache User Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserGroup&quot;,
    group: &quot;ElastiCache&quot;,
    properties: ({}) => ({
      UserGroupId: &quot;mygroup&quot;,
      Engine: &quot;redis&quot;,
      UserIds: [&quot;default&quot;, &quot;myuser&quot;],
    }),
    dependencies: ({}) => ({
      users: [&quot;myuser&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElastiCache"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">UserGroupId</span>: <span class="hljs-string">"mygroup"</span>,
      <span class="hljs-title class_">Engine</span>: <span class="hljs-string">"redis"</span>,
      <span class="hljs-title class_">UserIds</span>: [<span class="hljs-string">"default"</span>, <span class="hljs-string">"myuser"</span>],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">users</span>: [<span class="hljs-string">"myuser"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createusergroupcommandinput.html">CreateUserGroupGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../ElastiCache/UserGroup.md">ElastiCache UserGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-redis-full">elasticache redis-full</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::UserGroup
" style="position: relative;">gc l -t ElastiCache::UserGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::UserGroup from aws                                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: mygroup                                                                       │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   UserGroupId: mygroup                                                              │
│   Status: active                                                                    │
│   Engine: redis                                                                     │
│   UserIds:                                                                          │
│     - &quot;myuser&quot;                                                                      │
│     - &quot;default&quot;                                                                     │
│   MinimumEngineVersion: 6.0                                                         │
│   ReplicationGroups: []                                                             │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:usergroup:mygroup                 │
│   Tags:                                                                             │
│     - Key: mykey                                                                    │
│       Value: myvalue                                                                │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────┬───────────────────────────────────────────────────────────┤
│ ElastiCache::UserGroup │ mygroup                                                   │
└────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ElastiCache::UserGroup&quot; executed in 3s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::UserGroup from aws                                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: mygroup                                                                       │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   UserGroupId: mygroup                                                              │
│   Status: active                                                                    │
│   Engine: redis                                                                     │
│   UserIds:                                                                          │
│     - "myuser"                                                                      │
│     - "default"                                                                     │
│   MinimumEngineVersion: 6.0                                                         │
│   ReplicationGroups: []                                                             │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:usergroup:mygroup                 │
│   Tags:                                                                             │
│     - Key: mykey                                                                    │
│       Value: myvalue                                                                │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────┬───────────────────────────────────────────────────────────┤
│ ElastiCache::UserGroup │ mygroup                                                   │
└────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ElastiCache::UserGroup" executed in 3s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
