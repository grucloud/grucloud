// docs/Providers/AWS/resources/CognitoIdentityServiceProvider/UserPool.md
var frontmatter = {
	"id": "UserPool",
	"title": "User Pool"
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
var contentHtml = `<h1 id="user-pool">User Pool</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cognito/v2/idp/user-pools">Cognito User Pool</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserPool&quot;,
    group: &quot;CognitoIdentityServiceProvider&quot;,
    properties: () => ({
      PoolName: &quot;my-user-pool&quot;,
      Tags: {
        mykey1: &quot;myvalue&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserPool"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CognitoIdentityServiceProvider"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">PoolName</span>: <span class="hljs-string">"my-user-pool"</span>,
      <span class="hljs-title class_">Tags</span>: {
        <span class="hljs-attr">mykey1</span>: <span class="hljs-string">"myvalue"</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cognito-identity-provider/interfaces/createuserpoolcommandinput.html">CreateUserPoolCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./IdentityProvider.md">Identity Provider</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./UserPoolClient.md">User Pool Client</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentityServiceProvider/identity-provider">Simple user pool</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">serverless-patterns cognito-httpapi</a></li>
</ul>
<h2 id="list">List</h2>
<p>The user pools can be filtered with the <em>UserPool</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t UserPool
" style="position: relative;">gc l -t UserPool
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPool from aws                 │
├─────────────────────────────────────────────────────────────────────┤
│ name: my-user-pool                                                  │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   AccountRecoverySetting:                                           │
│     RecoveryMechanisms:                                             │
│       - Name: verified_email                                        │
│         Priority: 1                                                 │
│       - Name: verified_phone_number                                 │
│         Priority: 2                                                 │
│   AdminCreateUserConfig:                                            │
│     AllowAdminCreateUserOnly: false                                 │
│     UnusedAccountValidityDays: 7                                    │
│   Arn: arn:aws:cognito-idp:us-east-1:840541460064:userpool/us-east… │
│   AutoVerifiedAttributes:                                           │
│     - &quot;email&quot;                                                       │
│   CreationDate: 2022-03-13T15:49:14.632Z                            │
│   EmailConfiguration:                                               │
│     EmailSendingAccount: COGNITO_DEFAULT                            │
│   EstimatedNumberOfUsers: 0                                         │
│   Id: us-east-1_fQ74O4Y78                                           │
│   LambdaConfig:                                                     │
│   LastModifiedDate: 2022-03-13T15:49:14.632Z                        │
│   MfaConfiguration: OFF                                             │
│   Name: my-user-pool                                                │
│   Policies:                                                         │
│     PasswordPolicy:                                                 │
│       MinimumLength: 8                                              │
│       RequireLowercase: true                                        │
│       RequireNumbers: true                                          │
│       RequireSymbols: true                                          │
│       RequireUppercase: true                                        │
│       TemporaryPasswordValidityDays: 7                              │
│   SchemaAttributes:                                                 │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: false                                                │
│       Name: sub                                                     │
│       Required: true                                                │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 1                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: name                                                    │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: given_name                                              │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: family_name                                             │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: middle_name                                             │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: nickname                                                │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: preferred_username                                      │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: profile                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: picture                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: website                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: email                                                   │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Boolean                                    │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: email_verified                                          │
│       Required: false                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: gender                                                  │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: birthdate                                               │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 10                                               │
│         MinLength: 10                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: zoneinfo                                                │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: locale                                                  │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: phone_number                                            │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Boolean                                    │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: phone_number_verified                                   │
│       Required: false                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: address                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Number                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: updated_at                                              │
│       NumberAttributeConstraints:                                   │
│         MinValue: 0                                                 │
│       Required: false                                               │
│   Tags:                                                             │
│     Name: my-user-pool                                              │
│     gc-created-by-provider: aws                                     │
│     gc-managed-by: grucloud                                         │
│     gc-project-name: identity-provider                              │
│     gc-stage: dev                                                   │
│     mykey: myvalue                                                  │
│   UsernameConfiguration:                                            │
│     CaseSensitive: false                                            │
│   VerificationMessageTemplate:                                      │
│     DefaultEmailOption: CONFIRM_WITH_CODE                           │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────────────────────────┬─────────────────────────┤
│ CognitoIdentityServiceProvider::UserPool │ my-user-pool            │
└──────────────────────────────────────────┴─────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t UserPool&quot; executed in 4s, 213 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 CognitoIdentityServiceProvider::UserPool from aws                 │
├─────────────────────────────────────────────────────────────────────┤
│ name: my-user-pool                                                  │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   AccountRecoverySetting:                                           │
│     RecoveryMechanisms:                                             │
│       - Name: verified_email                                        │
│         Priority: 1                                                 │
│       - Name: verified_phone_number                                 │
│         Priority: 2                                                 │
│   AdminCreateUserConfig:                                            │
│     AllowAdminCreateUserOnly: false                                 │
│     UnusedAccountValidityDays: 7                                    │
│   Arn: arn:aws:cognito-idp:us-east-1:840541460064:userpool/us-east… │
│   AutoVerifiedAttributes:                                           │
│     - "email"                                                       │
│   CreationDate: 2022-03-13T15:49:14.632Z                            │
│   EmailConfiguration:                                               │
│     EmailSendingAccount: COGNITO_DEFAULT                            │
│   EstimatedNumberOfUsers: 0                                         │
│   Id: us-east-1_fQ74O4Y78                                           │
│   LambdaConfig:                                                     │
│   LastModifiedDate: 2022-03-13T15:49:14.632Z                        │
│   MfaConfiguration: OFF                                             │
│   Name: my-user-pool                                                │
│   Policies:                                                         │
│     PasswordPolicy:                                                 │
│       MinimumLength: 8                                              │
│       RequireLowercase: true                                        │
│       RequireNumbers: true                                          │
│       RequireSymbols: true                                          │
│       RequireUppercase: true                                        │
│       TemporaryPasswordValidityDays: 7                              │
│   SchemaAttributes:                                                 │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: false                                                │
│       Name: sub                                                     │
│       Required: true                                                │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 1                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: name                                                    │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: given_name                                              │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: family_name                                             │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: middle_name                                             │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: nickname                                                │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: preferred_username                                      │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: profile                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: picture                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: website                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: email                                                   │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Boolean                                    │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: email_verified                                          │
│       Required: false                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: gender                                                  │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: birthdate                                               │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 10                                               │
│         MinLength: 10                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: zoneinfo                                                │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: locale                                                  │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: phone_number                                            │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Boolean                                    │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: phone_number_verified                                   │
│       Required: false                                               │
│     - AttributeDataType: String                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: address                                                 │
│       Required: false                                               │
│       StringAttributeConstraints:                                   │
│         MaxLength: 2048                                             │
│         MinLength: 0                                                │
│     - AttributeDataType: Number                                     │
│       DeveloperOnlyAttribute: false                                 │
│       Mutable: true                                                 │
│       Name: updated_at                                              │
│       NumberAttributeConstraints:                                   │
│         MinValue: 0                                                 │
│       Required: false                                               │
│   Tags:                                                             │
│     Name: my-user-pool                                              │
│     gc-created-by-provider: aws                                     │
│     gc-managed-by: grucloud                                         │
│     gc-project-name: identity-provider                              │
│     gc-stage: dev                                                   │
│     mykey: myvalue                                                  │
│   UsernameConfiguration:                                            │
│     CaseSensitive: false                                            │
│   VerificationMessageTemplate:                                      │
│     DefaultEmailOption: CONFIRM_WITH_CODE                           │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────────────────────────┬─────────────────────────┤
│ CognitoIdentityServiceProvider::UserPool │ my-user-pool            │
└──────────────────────────────────────────┴─────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t UserPool" executed in 4s, 213 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
