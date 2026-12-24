// docs/Providers/AWS/resources/IAM/User.md
var frontmatter = {
	"id": "User",
	"title": "User"
};
var toc = { "children": [
	{
		"value": "Add a user to groups",
		"id": "add-a-user-to-groups",
		"level": 3,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	},
	{
		"value": "AWS CLI",
		"id": "aws-cli",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="user">User</h1>
<p>Provides an Iam User</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      UserName: &quot;Alice&quot;,
    }),
    dependencies: () => ({
      policies: [&quot;myPolicy-to-user&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"User"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">UserName</span>: <span class="hljs-string">"Alice"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-user"</span>],
    }),
  },
];
</code></pre>
<h3 id="add-a-user-to-groups">Add a user to groups</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      UserName: &quot;Alice&quot;,
    }),
    dependencies: () => ({
      iamGroups: [&quot;Admin&quot;],
      policies: [&quot;myPolicy-to-user&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"User"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">UserName</span>: <span class="hljs-string">"Alice"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">iamGroups</span>: [<span class="hljs-string">"Admin"</span>],
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-user"</span>],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/createusercommandinput.html">CreateUserCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Group.md">Iam Group</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../RAM/PrincipalAssociation.md">RAM Principal Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t User
" style="position: relative;">gc l -t User
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────┐
│ 1 IAM::User from aws                                             │
├──────────────────────────────────────────────────────────────────┤
│ name: my-test-user                                               │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Path: /                                                        │
│   UserName: my-test-user                                         │
│   UserId: AIDA4HNBM2ZQBULNO5DHK                                  │
│   Arn: arn:aws:iam::840541460064:user/my-test-user               │
│   CreateDate: 2022-03-09T03:50:15.000Z                           │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: iam-user                                            │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: mytag                                                 │
│       Value: myvalue                                             │
│     - Key: Name                                                  │
│       Value: my-test-user                                        │
│   AttachedPolicies: []                                           │
│   AccessKeys: []                                                 │
│   Groups: []                                                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├───────────┬─────────────────────────────────────────────────────┤
│ IAM::User │ my-test-user                                        │
└───────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t User&quot; executed in 5s, 209 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────┐
│ 1 IAM::User from aws                                             │
├──────────────────────────────────────────────────────────────────┤
│ name: my-test-user                                               │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Path: /                                                        │
│   UserName: my-test-user                                         │
│   UserId: AIDA4HNBM2ZQBULNO5DHK                                  │
│   Arn: arn:aws:iam::840541460064:user/my-test-user               │
│   CreateDate: 2022-03-09T03:50:15.000Z                           │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: iam-user                                            │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: mytag                                                 │
│       Value: myvalue                                             │
│     - Key: Name                                                  │
│       Value: my-test-user                                        │
│   AttachedPolicies: []                                           │
│   AccessKeys: []                                                 │
│   Groups: []                                                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├───────────┬─────────────────────────────────────────────────────┤
│ IAM::User │ my-test-user                                        │
└───────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t User" executed in 5s, 209 MB
</code></pre>
<h3 id="aws-cli">AWS CLI</h3>
<p>List all iam users</p>
<pre><code data-code="aws iam list-users
" class="hljs" style="position: relative;">aws iam list-users
</code></pre>
<p>List the tags for a given user</p>
<pre><code data-code="aws iam list-user-tags --user-name Alice

" class="hljs" style="position: relative;">aws iam list-user-tags --user-name Alice

</code></pre>
<p>Delete a user:</p>
<pre><code data-code="aws iam delete-user --user-name Alice
" class="hljs" style="position: relative;">aws iam delete-user --user-name Alice
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
