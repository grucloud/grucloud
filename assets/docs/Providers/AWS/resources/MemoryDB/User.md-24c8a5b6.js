// docs/Providers/AWS/resources/MemoryDB/User.md
var frontmatter = {
	"id": "User",
	"title": "User"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="user">User</h1>
<p>Manages a <a href="https://console.aws.amazon.com/memorydb/home?#/users">MemoryDB User</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;MemoryDB&quot;,
    properties: ({}) => ({
      AccessString: &quot;on ~* &amp;* +@all&quot;,
      Name: &quot;my-user&quot;,
      AuthenticationMode: {
        Passwords: JSON.parse(process.env.MY_USER_MEMORYDB_USER_PASSWORDS),
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"User"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MemoryDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AccessString</span>: <span class="hljs-string">"on ~* &amp;* +@all"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-user"</span>,
      <span class="hljs-title class_">AuthenticationMode</span>: {
        <span class="hljs-title class_">Passwords</span>: <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(process.<span class="hljs-property">env</span>.<span class="hljs-property">MY_USER_MEMORYDB_USER_PASSWORDS</span>),
      },
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/MemoryDB/memorydb-simple">memorydb simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-memorydb/interfaces/createusercommandinput.html">CreateUserCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ACL.md">MemoryDB ACL</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MemoryDB::User
" style="position: relative;">gc l -t MemoryDB::User
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::User from aws                                                │
├──────────────────────────────────────────────────────────────────────────┤
│ name: default                                                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ACLNames:                                                              │
│     - &quot;open-access&quot;                                                      │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:user/default              │
│   AccessString: on ~* &amp;* +@all                                           │
│   Authentication:                                                        │
│     Type: no-password                                                    │
│   MinimumEngineVersion: 6.0                                              │
│   Name: default                                                          │
│   Status: active                                                         │
│   Tags: []                                                               │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-user                                                            │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ACLNames:                                                              │
│     - &quot;my-acl&quot;                                                           │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:user/my-user              │
│   AccessString: on ~* &amp;* +@all                                           │
│   Authentication:                                                        │
│     PasswordCount: 1                                                     │
│     Type: password                                                       │
│   MinimumEngineVersion: 6.2                                              │
│   Name: my-user                                                          │
│   Status: active                                                         │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: my-user                                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────┬────────────────────────────────────────────────────────┤
│ MemoryDB::User │ default                                                │
│                │ my-user                                                │
└────────────────┴────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t MemoryDB::User&quot; executed in 3s, 100 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 MemoryDB::User from aws                                                │
├──────────────────────────────────────────────────────────────────────────┤
│ name: default                                                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   ACLNames:                                                              │
│     - "open-access"                                                      │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:user/default              │
│   AccessString: on ~* &amp;* +@all                                           │
│   Authentication:                                                        │
│     Type: no-password                                                    │
│   MinimumEngineVersion: 6.0                                              │
│   Name: default                                                          │
│   Status: active                                                         │
│   Tags: []                                                               │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-user                                                            │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ACLNames:                                                              │
│     - "my-acl"                                                           │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:user/my-user              │
│   AccessString: on ~* &amp;* +@all                                           │
│   Authentication:                                                        │
│     PasswordCount: 1                                                     │
│     Type: password                                                       │
│   MinimumEngineVersion: 6.2                                              │
│   Name: my-user                                                          │
│   Status: active                                                         │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: my-user                                                     │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────┬────────────────────────────────────────────────────────┤
│ MemoryDB::User │ default                                                │
│                │ my-user                                                │
└────────────────┴────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t MemoryDB::User" executed in 3s, 100 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
