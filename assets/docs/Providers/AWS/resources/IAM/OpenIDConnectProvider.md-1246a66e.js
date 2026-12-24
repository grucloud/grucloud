// docs/Providers/AWS/resources/IAM/OpenIDConnectProvider.md
var frontmatter = {
	"id": "OpenIDConnectProvider",
	"title": "OpenIDConnectProvider"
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
	},
	{
		"value": "Aws Docs",
		"id": "aws-docs",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="open-id-connect-provider">OpenIDConnectProvider</h1>
<p>Provides an Iam Open ID Connect Provider.</p>
<p>The following example creates a Open ID Connect Provider for an EKS Cluster.</p>
<p>Upon creation, the SSL certicate chain is fetched from the <code>identity.oidc.issuer</code> URL provided by the EKS cluster. The thumbprint of the last certificate is formatted, it is required as an input for the creation of the OpenIDConnectProvider resource.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;OpenIDConnectProvider&quot;,
    group: &quot;IAM&quot;,
    dependencies: () => ({ cluster: &quot;my-cluster&quot; }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"OpenIDConnectProvider"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">cluster</span>: <span class="hljs-string">"my-cluster"</span> }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/openid-connect-github">openid-connect-github</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-simple">eks simple</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/createopenidconnectprovidercommandinput.html">CreateOpenIDConnectProviderCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../EKS/Cluster.md">EKS Cluster</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Role.md">IAM Role</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t IAM::OpenIDConnectProvider
" style="position: relative;">gc l -t IAM::OpenIDConnectProvider
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::OpenIDConnectProvider from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: oidp::token.actions.githubusercontent.com                                       │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   ClientIDList:                                                                       │
│     - &quot;sts.amazonaws.com&quot;                                                             │
│   ThumbprintList:                                                                     │
│     - &quot;e7eea674ca718e3befd90858e09f8372ad0ae2aa&quot;                                      │
│   Url: token.actions.githubusercontent.com                                            │
│   CreateDate: 2022-07-30T11:12:30.676Z                                                │
│   Arn: arn:aws:iam::840541460064:oidc-provider/token.actions.githubusercontent.com    │
│   Tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: openid-connect-github                                                    │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: oidp::token.actions.githubusercontent.com                                │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├────────────────────────────┬─────────────────────────────────────────────────────────┤
│ IAM::OpenIDConnectProvider │ oidp::token.actions.githubusercontent.com               │
└────────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t IAM::OpenIDConnectProvider&quot; executed in 6s, 109 MBs
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::OpenIDConnectProvider from aws                                                 │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: oidp::token.actions.githubusercontent.com                                       │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   ClientIDList:                                                                       │
│     - "sts.amazonaws.com"                                                             │
│   ThumbprintList:                                                                     │
│     - "e7eea674ca718e3befd90858e09f8372ad0ae2aa"                                      │
│   Url: token.actions.githubusercontent.com                                            │
│   CreateDate: 2022-07-30T11:12:30.676Z                                                │
│   Arn: arn:aws:iam::840541460064:oidc-provider/token.actions.githubusercontent.com    │
│   Tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: openid-connect-github                                                    │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: oidp::token.actions.githubusercontent.com                                │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├────────────────────────────┬─────────────────────────────────────────────────────────┤
│ IAM::OpenIDConnectProvider │ oidp::token.actions.githubusercontent.com               │
└────────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t IAM::OpenIDConnectProvider" executed in 6s, 109 MBs
</code></pre>
<h3 id="aws-docs">Aws Docs</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html">Creating OpenID Connect (OIDC) identity providers</a></li>
<li><a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Create an IAM OIDC provider for your cluster</a></li>
<li><a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc_verify-thumbprint.html">Obtaining the root CA thumbprint for an OpenID Connect Identity Provider</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
