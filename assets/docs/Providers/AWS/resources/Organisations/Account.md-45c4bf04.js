// docs/Providers/AWS/resources/Organisations/Account.md
var frontmatter = {
	"id": "Account",
	"title": "Account"
};
var toc = { "children": [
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="account">Account</h1>
<p>Provides an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisation Account</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Account&quot;,
    group: &quot;Organisations&quot;,
    properties: ({}) => ({
      Name: &quot;test account&quot;,
      Email: &quot;test@mydomain.com&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Account"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"test account"</span>,
      <span class="hljs-title class_">Email</span>: <span class="hljs-string">"test@mydomain.com"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Organisation/organisations-policy">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-organizations/interfaces/createaccountcommandinput.html">CreateAccountCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../Inspector2/DelegatedAdminAccount.md">Inspector2 Delegated Admin Account</a></li>
<li><a href="./PolicyAttachment.md">Organisations Policy Attachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Organisations::Account
" style="position: relative;">gc l -t Organisations::Account
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 5 Organisations::Account from aws                                │
├──────────────────────────────────────────────────────────────────┤
│ name: test account                                               │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Arn: arn:aws:organizations::840541460064:account/o-xs8pjirjbw… │
│   Email: test@grucloud.com                                       │
│   Id: 000542909724                                               │
│   JoinedMethod: CREATED                                          │
│   JoinedTimestamp: 2022-11-01T19:19:28.413Z                      │
│   Name: test account                                             │
│   Status: ACTIVE                                                 │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├────────────────────────┬────────────────────────────────────────┤
│ Organisations::Account │ test account                           │
└────────────────────────┴────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command &quot;gc l -t Organisations::Account&quot; executed in 3s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 5 Organisations::Account from aws                                │
├──────────────────────────────────────────────────────────────────┤
│ name: test account                                               │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Arn: arn:aws:organizations::840541460064:account/o-xs8pjirjbw… │
│   Email: test@grucloud.com                                       │
│   Id: 000542909724                                               │
│   JoinedMethod: CREATED                                          │
│   JoinedTimestamp: 2022-11-01T19:19:28.413Z                      │
│   Name: test account                                             │
│   Status: ACTIVE                                                 │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├────────────────────────┬────────────────────────────────────────┤
│ Organisations::Account │ test account                           │
└────────────────────────┴────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command "gc l -t Organisations::Account" executed in 3s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
