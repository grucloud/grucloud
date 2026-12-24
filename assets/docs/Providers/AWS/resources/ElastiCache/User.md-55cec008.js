// docs/Providers/AWS/resources/ElastiCache/User.md
var frontmatter = {
	"id": "User",
	"title": "User"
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
var contentHtml = `<h1 id="user">User</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#/users">ElastiCache User</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;ElastiCache&quot;,
    properties: ({}) => ({
      UserId: &quot;myuser&quot;,
      UserName: &quot;myuser&quot;,
      Engine: &quot;redis&quot;,
      AccessString: &quot;on ~* +@all&quot;,
      Authentication: {
        Type: &quot;password&quot;,
        Passwords: JSON.parse(process.env.MYUSER_ELASTICACHE_USER_PASSWORDS),
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"User"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ElastiCache"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">UserId</span>: <span class="hljs-string">"myuser"</span>,
      <span class="hljs-title class_">UserName</span>: <span class="hljs-string">"myuser"</span>,
      <span class="hljs-title class_">Engine</span>: <span class="hljs-string">"redis"</span>,
      <span class="hljs-title class_">AccessString</span>: <span class="hljs-string">"on ~* +@all"</span>,
      <span class="hljs-title class_">Authentication</span>: {
        <span class="hljs-title class_">Type</span>: <span class="hljs-string">"password"</span>,
        <span class="hljs-title class_">Passwords</span>: <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(process.<span class="hljs-property">env</span>.<span class="hljs-property">MYUSER_ELASTICACHE_USER_PASSWORDS</span>),
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createusercommandinput.html">CreateUserCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ElastiCache/UserGroup.md">ElastiCache UserGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-redis-full">elasticache redis-full</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::User
" style="position: relative;">gc l -t ElastiCache::User
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::User from aws                                                    │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                   │
│ managedByUs: NO                                                                 │
│ live:                                                                           │
│   UserId: default                                                               │
│   UserName: default                                                             │
│   Status: active                                                                │
│   Engine: redis                                                                 │
│   MinimumEngineVersion: 6.0                                                     │
│   AccessString: on ~* +@all                                                     │
│   UserGroupIds: []                                                              │
│   Authentication:                                                               │
│     Type: no-password                                                           │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:user:default                  │
│   Tags: []                                                                      │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├───────────────────┬────────────────────────────────────────────────────────────┤
│ ElastiCache::User │ default                                                    │
└───────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ElastiCache::User&quot; executed in 3s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 ElastiCache::User from aws                                                    │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                   │
│ managedByUs: NO                                                                 │
│ live:                                                                           │
│   UserId: default                                                               │
│   UserName: default                                                             │
│   Status: active                                                                │
│   Engine: redis                                                                 │
│   MinimumEngineVersion: 6.0                                                     │
│   AccessString: on ~* +@all                                                     │
│   UserGroupIds: []                                                              │
│   Authentication:                                                               │
│     Type: no-password                                                           │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:user:default                  │
│   Tags: []                                                                      │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├───────────────────┬────────────────────────────────────────────────────────────┤
│ ElastiCache::User │ default                                                    │
└───────────────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ElastiCache::User" executed in 3s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
