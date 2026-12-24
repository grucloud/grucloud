// docs/Providers/AWS/resources/CognitoIdentityServiceProvider/IdentityProvider.md
var frontmatter = {
	"id": "IdentityProvider",
	"title": "Identity Provider"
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
var contentHtml = `<h1 id="identity-provider">Identity Provider</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cognito/v2/idp/user-pools">Cognito Identity Provider</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cognito-identity-provider/interfaces/createidentityprovidercommandinput.html">CreateIdentityProviderCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./UserPool.md">User Pool</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentityServiceProvider/identity-provider">Simple identity provider</a></li>
</ul>
<h2 id="list">List</h2>
<p>The user pools can be filtered with the <em>IdentityProvider</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t IdentityProvider
" style="position: relative;">gc l -t IdentityProvider
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
