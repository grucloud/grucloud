// docs/Providers/AWS/resources/Inspector2/DelegatedAdminAccount.md
var frontmatter = {
	"id": "DelegatedAdminAccount",
	"title": "Delegated Admin Account"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="delegated-admin-account">Delegated Admin Account</h1>
<p>Manages an <a href="https://console.aws.amazon.com/inspector/v2/home?#/get-started">AWS Inspector2 Delegated Admin Account</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DelegatedAdminAccount&quot;,
    group: &quot;Inspector2&quot;,
    dependencies: ({}) => ({
      account: &quot;test account&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DelegatedAdminAccount"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Inspector2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">account</span>: <span class="hljs-string">"test account"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Inspector2/inspector2-simple">inspector2-simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-inspector2/interfaces/enabledelegatedadminaccountcommandinput.html">EnableDelegatedAdminAccountCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Organisations/Account.md">Organisations Account</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Inspector2::DelegatedAdminAccount
" style="position: relative;">gc l -t Inspector2::DelegatedAdminAccount
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::DelegatedAdminAccount from aws                                      │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   delegatedAdminAccountId: 440541460065                                           │
│   status: ENABLED                                                                 │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────────────────┬──────────────────────────────────────────────┤
│ Inspector2::DelegatedAdminAccount │ default                                      │
└───────────────────────────────────┴──────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Inspector2::DelegatedAdminAccount&quot; executed in 3s, 116 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::DelegatedAdminAccount from aws                                      │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   delegatedAdminAccountId: 440541460065                                           │
│   status: ENABLED                                                                 │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────────────────┬──────────────────────────────────────────────┤
│ Inspector2::DelegatedAdminAccount │ default                                      │
└───────────────────────────────────┴──────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Inspector2::DelegatedAdminAccount" executed in 3s, 116 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
