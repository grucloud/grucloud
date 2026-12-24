// docs/Providers/AWS/resources/CognitoIdentityServiceProvider/UserPoolDomain.md
var frontmatter = {
	"id": "UserPoolDomain",
	"title": "User Pool Domain"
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
var contentHtml = `<h1 id="user-pool-domain">User Pool Domain</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cognito/v2/idp/user-pools">Cognito User Pool Domain</a>.</p>
<h2 id="sample-code">Sample code</h2>
<p>Create a user pool domain provider by Cognito:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserPoolDomain&quot;,
    group: &quot;CognitoIdentityServiceProvider&quot;,
    properties: ({}) => ({
      Domain: &quot;my-user-pool-domain&quot;,
    }),
    dependencies: () => ({ userPool: &quot;my-user-pool&quot; }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserPoolDomain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CognitoIdentityServiceProvider"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Domain</span>: <span class="hljs-string">"my-user-pool-domain"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">userPool</span>: <span class="hljs-string">"my-user-pool"</span> }),
  },
];
</code></pre>
<p>Create a user pool domain attached to a ACM certificate:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserPoolDomain&quot;,
    group: &quot;CognitoIdentityServiceProvider&quot;,
    name: &quot;auth.grucloud.org&quot;,
    dependencies: () => ({
      userPool: &quot;my-user-pool&quot;,
      certificate: &quot;grucloud.org&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserPoolDomain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CognitoIdentityServiceProvider"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"auth.grucloud.org"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">userPool</span>: <span class="hljs-string">"my-user-pool"</span>,
      <span class="hljs-attr">certificate</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cognito-identity-provider/interfaces/createuserpooldomaincommandinput.html">CreateUserPoolDomainCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./UserPool.md">User Pool</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentityServiceProvider/identity-provider">Simple user pool</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">serverless-patterns cognito-httpapi</a></li>
</ul>
<h2 id="list">List</h2>
<p>The user pool domains can be filtered with the <code>CognitoIdentityServiceProvider::UserPoolDomain</code> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CognitoIdentityServiceProvider::UserPoolDomain
" style="position: relative;">gc l -t CognitoIdentityServiceProvider::UserPoolDomain
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPoolDomain from aws              │
├────────────────────────────────────────────────────────────────────────┤
│ name: grucloudtest                                                     │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   AWSAccountId: 840541460064                                           │
│   CloudFrontDistribution: d3oia8etllorh5.cloudfront.net                │
│   CustomDomainConfig:                                                  │
│   Domain: grucloudtest                                                 │
│   S3Bucket: aws-cognito-prod-iad-assets                                │
│   Status: ACTIVE                                                       │
│   UserPoolId: us-east-1_tDHdxw26v                                      │
│   Version: 20220313205736                                              │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────────────────────────────────┬──────────────────────┤
│ CognitoIdentityServiceProvider::UserPoolDomain │ grucloudtest         │
└────────────────────────────────────────────────┴──────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CognitoIdentityServiceProvider::UserPoolDomain&quot; executed in 4s, 131 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPoolDomain from aws              │
├────────────────────────────────────────────────────────────────────────┤
│ name: grucloudtest                                                     │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   AWSAccountId: 840541460064                                           │
│   CloudFrontDistribution: d3oia8etllorh5.cloudfront.net                │
│   CustomDomainConfig:                                                  │
│   Domain: grucloudtest                                                 │
│   S3Bucket: aws-cognito-prod-iad-assets                                │
│   Status: ACTIVE                                                       │
│   UserPoolId: us-east-1_tDHdxw26v                                      │
│   Version: 20220313205736                                              │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────────────────────────────────┬──────────────────────┤
│ CognitoIdentityServiceProvider::UserPoolDomain │ grucloudtest         │
└────────────────────────────────────────────────┴──────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CognitoIdentityServiceProvider::UserPoolDomain" executed in 4s, 131 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
