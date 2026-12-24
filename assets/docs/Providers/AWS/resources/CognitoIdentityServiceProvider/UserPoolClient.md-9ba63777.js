// docs/Providers/AWS/resources/CognitoIdentityServiceProvider/UserPoolClient.md
var frontmatter = {
	"id": "UserPoolClient",
	"title": "User Pool Client"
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
var contentHtml = `<h1 id="user-pool-client">User Pool Client</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cognito/v2/idp/user-pools">Cognito User Pool Client</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserPoolClient&quot;,
    group: &quot;CognitoIdentityServiceProvider&quot;,
    properties: ({}) => ({
      ClientName: &quot;my-user-pool-client&quot;,
      IdTokenValidity: 60,
      ExplicitAuthFlows: [
        &quot;ALLOW_REFRESH_TOKEN_AUTH&quot;,
        &quot;ALLOW_USER_PASSWORD_AUTH&quot;,
      ],
      ReadAttributes: [
        &quot;address&quot;,
        &quot;birthdate&quot;,
        &quot;email&quot;,
        &quot;email_verified&quot;,
        &quot;family_name&quot;,
        &quot;gender&quot;,
        &quot;given_name&quot;,
        &quot;locale&quot;,
        &quot;middle_name&quot;,
        &quot;name&quot;,
        &quot;nickname&quot;,
        &quot;phone_number&quot;,
        &quot;phone_number_verified&quot;,
        &quot;picture&quot;,
        &quot;preferred_username&quot;,
        &quot;profile&quot;,
        &quot;updated_at&quot;,
        &quot;website&quot;,
        &quot;zoneinfo&quot;,
      ],
      WriteAttributes: [
        &quot;address&quot;,
        &quot;birthdate&quot;,
        &quot;email&quot;,
        &quot;family_name&quot;,
        &quot;gender&quot;,
        &quot;given_name&quot;,
        &quot;locale&quot;,
        &quot;middle_name&quot;,
        &quot;name&quot;,
        &quot;nickname&quot;,
        &quot;phone_number&quot;,
        &quot;picture&quot;,
        &quot;preferred_username&quot;,
        &quot;profile&quot;,
        &quot;updated_at&quot;,
        &quot;website&quot;,
        &quot;zoneinfo&quot;,
      ],
    }),
    dependencies: () => ({ userPool: &quot;my-user-pool&quot; }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserPoolClient"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CognitoIdentityServiceProvider"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClientName</span>: <span class="hljs-string">"my-user-pool-client"</span>,
      <span class="hljs-title class_">IdTokenValidity</span>: <span class="hljs-number">60</span>,
      <span class="hljs-title class_">ExplicitAuthFlows</span>: [
        <span class="hljs-string">"ALLOW_REFRESH_TOKEN_AUTH"</span>,
        <span class="hljs-string">"ALLOW_USER_PASSWORD_AUTH"</span>,
      ],
      <span class="hljs-title class_">ReadAttributes</span>: [
        <span class="hljs-string">"address"</span>,
        <span class="hljs-string">"birthdate"</span>,
        <span class="hljs-string">"email"</span>,
        <span class="hljs-string">"email_verified"</span>,
        <span class="hljs-string">"family_name"</span>,
        <span class="hljs-string">"gender"</span>,
        <span class="hljs-string">"given_name"</span>,
        <span class="hljs-string">"locale"</span>,
        <span class="hljs-string">"middle_name"</span>,
        <span class="hljs-string">"name"</span>,
        <span class="hljs-string">"nickname"</span>,
        <span class="hljs-string">"phone_number"</span>,
        <span class="hljs-string">"phone_number_verified"</span>,
        <span class="hljs-string">"picture"</span>,
        <span class="hljs-string">"preferred_username"</span>,
        <span class="hljs-string">"profile"</span>,
        <span class="hljs-string">"updated_at"</span>,
        <span class="hljs-string">"website"</span>,
        <span class="hljs-string">"zoneinfo"</span>,
      ],
      <span class="hljs-title class_">WriteAttributes</span>: [
        <span class="hljs-string">"address"</span>,
        <span class="hljs-string">"birthdate"</span>,
        <span class="hljs-string">"email"</span>,
        <span class="hljs-string">"family_name"</span>,
        <span class="hljs-string">"gender"</span>,
        <span class="hljs-string">"given_name"</span>,
        <span class="hljs-string">"locale"</span>,
        <span class="hljs-string">"middle_name"</span>,
        <span class="hljs-string">"name"</span>,
        <span class="hljs-string">"nickname"</span>,
        <span class="hljs-string">"phone_number"</span>,
        <span class="hljs-string">"picture"</span>,
        <span class="hljs-string">"preferred_username"</span>,
        <span class="hljs-string">"profile"</span>,
        <span class="hljs-string">"updated_at"</span>,
        <span class="hljs-string">"website"</span>,
        <span class="hljs-string">"zoneinfo"</span>,
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">userPool</span>: <span class="hljs-string">"my-user-pool"</span> }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cognito-identity-provider/interfaces/createuserpoolclientcommandinput.html">CreateUserPoolClientCommandInput</a></li>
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
<p>The user pool clients can be filtered with the <em>CognitoIdentityServiceProvider::UserPoolClient"</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CognitoIdentityServiceProvider::UserPoolClient
" style="position: relative;">gc l -t CognitoIdentityServiceProvider::UserPoolClient
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPoolClient from aws                 │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-userpool-client                                                  │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AccessTokenValidity: 60                                                 │
│   AllowedOAuthFlowsUserPoolClient: false                                  │
│   ClientId: 7flmflcl8mjp4k3447sger85ul                                    │
│   ClientName: my-userpool-client                                          │
│   CreationDate: 2022-03-13T17:01:28.371Z                                  │
│   EnableTokenRevocation: true                                             │
│   ExplicitAuthFlows:                                                      │
│     - &quot;ALLOW_REFRESH_TOKEN_AUTH&quot;                                          │
│     - &quot;ALLOW_USER_PASSWORD_AUTH&quot;                                          │
│   IdTokenValidity: 60                                                     │
│   LastModifiedDate: 2022-03-13T17:01:28.371Z                              │
│   PreventUserExistenceErrors: ENABLED                                     │
│   ReadAttributes:                                                         │
│     - &quot;address&quot;                                                           │
│     - &quot;birthdate&quot;                                                         │
│     - &quot;email&quot;                                                             │
│     - &quot;email_verified&quot;                                                    │
│     - &quot;family_name&quot;                                                       │
│     - &quot;gender&quot;                                                            │
│     - &quot;given_name&quot;                                                        │
│     - &quot;locale&quot;                                                            │
│     - &quot;middle_name&quot;                                                       │
│     - &quot;name&quot;                                                              │
│     - &quot;nickname&quot;                                                          │
│     - &quot;phone_number&quot;                                                      │
│     - &quot;phone_number_verified&quot;                                             │
│     - &quot;picture&quot;                                                           │
│     - &quot;preferred_username&quot;                                                │
│     - &quot;profile&quot;                                                           │
│     - &quot;updated_at&quot;                                                        │
│     - &quot;website&quot;                                                           │
│     - &quot;zoneinfo&quot;                                                          │
│   RefreshTokenValidity: 30                                                │
│   TokenValidityUnits:                                                     │
│     AccessToken: minutes                                                  │
│     IdToken: minutes                                                      │
│     RefreshToken: days                                                    │
│   UserPoolId: us-east-1_m1DsZWidI                                         │
│   WriteAttributes:                                                        │
│     - &quot;address&quot;                                                           │
│     - &quot;birthdate&quot;                                                         │
│     - &quot;email&quot;                                                             │
│     - &quot;family_name&quot;                                                       │
│     - &quot;gender&quot;                                                            │
│     - &quot;given_name&quot;                                                        │
│     - &quot;locale&quot;                                                            │
│     - &quot;middle_name&quot;                                                       │
│     - &quot;name&quot;                                                              │
│     - &quot;nickname&quot;                                                          │
│     - &quot;phone_number&quot;                                                      │
│     - &quot;picture&quot;                                                           │
│     - &quot;preferred_username&quot;                                                │
│     - &quot;profile&quot;                                                           │
│     - &quot;updated_at&quot;                                                        │
│     - &quot;website&quot;                                                           │
│     - &quot;zoneinfo&quot;                                                          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────────────────────┬─────────────────────────┤
│ CognitoIdentityServiceProvider::UserPoolClient │ my-userpool-client      │
└────────────────────────────────────────────────┴─────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t CognitoIdentityServiceProvider::UserPoolClient&quot; executed in 4s, 198 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPoolClient from aws                 │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-userpool-client                                                  │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AccessTokenValidity: 60                                                 │
│   AllowedOAuthFlowsUserPoolClient: false                                  │
│   ClientId: 7flmflcl8mjp4k3447sger85ul                                    │
│   ClientName: my-userpool-client                                          │
│   CreationDate: 2022-03-13T17:01:28.371Z                                  │
│   EnableTokenRevocation: true                                             │
│   ExplicitAuthFlows:                                                      │
│     - "ALLOW_REFRESH_TOKEN_AUTH"                                          │
│     - "ALLOW_USER_PASSWORD_AUTH"                                          │
│   IdTokenValidity: 60                                                     │
│   LastModifiedDate: 2022-03-13T17:01:28.371Z                              │
│   PreventUserExistenceErrors: ENABLED                                     │
│   ReadAttributes:                                                         │
│     - "address"                                                           │
│     - "birthdate"                                                         │
│     - "email"                                                             │
│     - "email_verified"                                                    │
│     - "family_name"                                                       │
│     - "gender"                                                            │
│     - "given_name"                                                        │
│     - "locale"                                                            │
│     - "middle_name"                                                       │
│     - "name"                                                              │
│     - "nickname"                                                          │
│     - "phone_number"                                                      │
│     - "phone_number_verified"                                             │
│     - "picture"                                                           │
│     - "preferred_username"                                                │
│     - "profile"                                                           │
│     - "updated_at"                                                        │
│     - "website"                                                           │
│     - "zoneinfo"                                                          │
│   RefreshTokenValidity: 30                                                │
│   TokenValidityUnits:                                                     │
│     AccessToken: minutes                                                  │
│     IdToken: minutes                                                      │
│     RefreshToken: days                                                    │
│   UserPoolId: us-east-1_m1DsZWidI                                         │
│   WriteAttributes:                                                        │
│     - "address"                                                           │
│     - "birthdate"                                                         │
│     - "email"                                                             │
│     - "family_name"                                                       │
│     - "gender"                                                            │
│     - "given_name"                                                        │
│     - "locale"                                                            │
│     - "middle_name"                                                       │
│     - "name"                                                              │
│     - "nickname"                                                          │
│     - "phone_number"                                                      │
│     - "picture"                                                           │
│     - "preferred_username"                                                │
│     - "profile"                                                           │
│     - "updated_at"                                                        │
│     - "website"                                                           │
│     - "zoneinfo"                                                          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────────────────────┬─────────────────────────┤
│ CognitoIdentityServiceProvider::UserPoolClient │ my-userpool-client      │
└────────────────────────────────────────────────┴─────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t CognitoIdentityServiceProvider::UserPoolClient" executed in 4s, 198 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
