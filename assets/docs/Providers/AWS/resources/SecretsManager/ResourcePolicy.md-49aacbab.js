// docs/Providers/AWS/resources/SecretsManager/ResourcePolicy.md
var frontmatter = {
	"id": "Resource Policy",
	"title": "ResourcePolicy"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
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
var contentHtml = `<h1 id="resource-policy">ResourcePolicy</h1>
<p>Provides a <a href="https://console.aws.amazon.com/secretsmanager/listsecrets">Secret Manager Resource Policy</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
   {
    type: &quot;ResourcePolicy&quot;,
    group: &quot;SecretsManager&quot;,
    properties: ({}) => ({
      ResourcePolicy: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;EnableAnotherAWSAccountToReadTheSecret&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              AWS: \`arn:aws:iam::548529576214:root\`,
            },
            Action: &quot;secretsmanager:GetSecretValue&quot;,
            Resource: \`*\`,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      secret: &quot;prod/myapp/db&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
   {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourcePolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SecretsManager"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ResourcePolicy</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"EnableAnotherAWSAccountToReadTheSecret"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-attr">AWS</span>: <span class="hljs-string">\`arn:aws:iam::548529576214:root\`</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"secretsmanager:GetSecretValue"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`*\`</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">secret</span>: <span class="hljs-string">"prod/myapp/db"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/SecretsManager/secrets-manager-simple">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-secrets-manager/interfaces/putresourcepolicycommandinput.html">PutResourcePolicyCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Secret.md">Secret</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<p>List the secret manager resource policy with the <strong>ResourcePolicy</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t SecretsManager::ResourcePolicy
" style="position: relative;">gc list -t SecretsManager::ResourcePolicy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1 
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SecretsManager::ResourcePolicy from aws                                                                  │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: prod/myapp/db                                                                                        │
│ managedByUs: NO                                                                                            │
│ live:                                                                                                      │
│   ARN: arn:aws:secretsmanager:us-east-1:840541460064:secret:prod/myapp/db-oH2d1H                           │
│   Name: prod/myapp/db                                                                                      │
│   ResourcePolicy: {                                                                                        │
│   &quot;Version&quot; : &quot;2012-10-17&quot;,                                                                                │
│   &quot;Statement&quot; : [ {                                                                                        │
│     &quot;Sid&quot; : &quot;EnableAnotherAWSAccountToReadTheSecret&quot;,                                                      │
│     &quot;Effect&quot; : &quot;Allow&quot;,                                                                                    │
│     &quot;Principal&quot; : {                                                                                        │
│       &quot;AWS&quot; : &quot;arn:aws:iam::148529576215:root&quot;                                                             │
│     },                                                                                                     │
│     &quot;Action&quot; : &quot;secretsmanager:GetSecretValue&quot;,                                                            │
│     &quot;Resource&quot; : &quot;*&quot;                                                                                       │
│   } ]                                                                                                      │
│ }                                                                                                          │
│                                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                       │
├────────────────────────────────┬──────────────────────────────────────────────────────────────────────────┤
│ SecretsManager::ResourcePolicy │ prod/myapp/db                                                            │
└────────────────────────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t SecretsManager::ResourcePolicy&quot; executed in 5s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1 
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SecretsManager::ResourcePolicy from aws                                                                  │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: prod/myapp/db                                                                                        │
│ managedByUs: NO                                                                                            │
│ live:                                                                                                      │
│   ARN: arn:aws:secretsmanager:us-east-1:840541460064:secret:prod/myapp/db-oH2d1H                           │
│   Name: prod/myapp/db                                                                                      │
│   ResourcePolicy: {                                                                                        │
│   "Version" : "2012-10-17",                                                                                │
│   "Statement" : [ {                                                                                        │
│     "Sid" : "EnableAnotherAWSAccountToReadTheSecret",                                                      │
│     "Effect" : "Allow",                                                                                    │
│     "Principal" : {                                                                                        │
│       "AWS" : "arn:aws:iam::148529576215:root"                                                             │
│     },                                                                                                     │
│     "Action" : "secretsmanager:GetSecretValue",                                                            │
│     "Resource" : "*"                                                                                       │
│   } ]                                                                                                      │
│ }                                                                                                          │
│                                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                       │
├────────────────────────────────┬──────────────────────────────────────────────────────────────────────────┤
│ SecretsManager::ResourcePolicy │ prod/myapp/db                                                            │
└────────────────────────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t SecretsManager::ResourcePolicy" executed in 5s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
