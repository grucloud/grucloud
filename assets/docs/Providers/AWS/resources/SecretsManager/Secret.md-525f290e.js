// docs/Providers/AWS/resources/SecretsManager/Secret.md
var frontmatter = {
	"id": "Secret",
	"title": "Secret"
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
var contentHtml = `<h1 id="secret">Secret</h1>
<p>Provides a <a href="https://console.aws.amazon.com/secretsmanager/listsecrets">Secret</a></p>
<h2 id="examples">Examples</h2>
<p>Call <code>generatePassword({ length })</code> with an integer of at least 8. The default length is 10. Each character is drawn from uppercase and lowercase letters, digits, and the symbols <code>!#\$%&amp;*+-_</code>.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Secret&quot;,
    group: &quot;SecretsManager&quot;,
    properties: ({ generatePassword }) => ({
      Name: &quot;prod/myapp/db&quot;,
      SecretString: {
        password: generatePassword({ length: 32 }),
        username: &quot;demousername&quot;,
      },
      Description: &quot;access postgres&quot;,
      Tags: [
        {
          Key: &quot;mykey&quot;,
          Value: &quot;myvalue&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Secret"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SecretsManager"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ generatePassword }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"prod/myapp/db"</span>,
      <span class="hljs-title class_">SecretString</span>: {
        <span class="hljs-attr">password</span>: <span class="hljs-title function_">generatePassword</span>({ <span class="hljs-attr">length</span>: <span class="hljs-number">32</span> }),
        <span class="hljs-attr">username</span>: <span class="hljs-string">"demousername"</span>,
      },
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"access postgres"</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"mykey"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"myvalue"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/SecretsManager/secrets-manager-simple">simple example</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/auroraserverless-secretsmanager">auroraserverless-secretsmanager</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">fargate-aurora-serverless-cdk</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/lambda-aurora-serverless">lambda-aurora-serverless</a></p>
</li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-secrets-manager/interfaces/createsecretcommandinput.html">CreateSecretCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/JobDefinition.md">Batch Job Definition</a></li>
<li><a href="../CloudWatchEvents/Connection.md">CloudWatchEvent Connection</a></li>
<li><a href="../ECS/TaskDefinition.md">ECS TaskDefinition</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../RDS/DBCluster.md">RDS DB Cluster</a></li>
<li><a href="../RDS/DBInstance.md">RDS DB Instance</a></li>
<li><a href="../RDS/DBProxy.md">RDS DB Proxy</a></li>
<li><a href="./ResourcePolicy.md">SecretsManager Resource Policy</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the secrets with the <strong>Secret</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Secret
" style="position: relative;">gc list -t Secret
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SecretsManager::Secret from aws                                                           │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: prod/myapp/db                                                                         │
│ managedByUs: Yes                                                                            │
│ live:                                                                                       │
│   SecretString:                                                                             │
│     password: ****************                                                              │
│     username: demousername                                                                  │
│   ARN: arn:aws:secretsmanager:us-east-1:840541460064:secret:prod/myapp/db-oH2d1H            │
│   CreatedDate: 2022-03-28T00:08:11.960Z                                                     │
│   Description: access postgres                                                              │
│   LastAccessedDate: 2022-07-18T00:00:00.000Z                                                │
│   LastChangedDate: 2022-07-18T09:23:23.707Z                                                 │
│   Name: prod/myapp/db                                                                       │
│   SecretVersionsToStages:                                                                   │
│     35b793c3-77fc-414e-a7b8-e8f685626de6:                                                   │
│       - &quot;AWSCURRENT&quot;                                                                        │
│     b5a2d97d-5cdb-4ffe-b5fe-f1d16a7f94af:                                                   │
│       - &quot;AWSPREVIOUS&quot;                                                                       │
│   Tags:                                                                                     │
│     - Key: gc-created-by-provider                                                           │
│       Value: aws                                                                            │
│     - Key: gc-managed-by                                                                    │
│       Value: grucloud                                                                       │
│     - Key: gc-project-name                                                                  │
│       Value: secrets-manager-simple                                                         │
│     - Key: gc-stage                                                                         │
│       Value: dev                                                                            │
│     - Key: mykey                                                                            │
│       Value: myvalue                                                                        │
│     - Key: Name                                                                             │
│       Value: prod/myapp/db                                                                  │
│                                                                                             │
└─────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                        │
├────────────────────────┬───────────────────────────────────────────────────────────────────┤
│ SecretsManager::Secret │ prod/myapp/db                                                     │
└────────────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Secret&quot; executed in 4s, 110 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SecretsManager::Secret from aws                                                           │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: prod/myapp/db                                                                         │
│ managedByUs: Yes                                                                            │
│ live:                                                                                       │
│   SecretString:                                                                             │
│     password: ****************                                                              │
│     username: demousername                                                                  │
│   ARN: arn:aws:secretsmanager:us-east-1:840541460064:secret:prod/myapp/db-oH2d1H            │
│   CreatedDate: 2022-03-28T00:08:11.960Z                                                     │
│   Description: access postgres                                                              │
│   LastAccessedDate: 2022-07-18T00:00:00.000Z                                                │
│   LastChangedDate: 2022-07-18T09:23:23.707Z                                                 │
│   Name: prod/myapp/db                                                                       │
│   SecretVersionsToStages:                                                                   │
│     35b793c3-77fc-414e-a7b8-e8f685626de6:                                                   │
│       - "AWSCURRENT"                                                                        │
│     b5a2d97d-5cdb-4ffe-b5fe-f1d16a7f94af:                                                   │
│       - "AWSPREVIOUS"                                                                       │
│   Tags:                                                                                     │
│     - Key: gc-created-by-provider                                                           │
│       Value: aws                                                                            │
│     - Key: gc-managed-by                                                                    │
│       Value: grucloud                                                                       │
│     - Key: gc-project-name                                                                  │
│       Value: secrets-manager-simple                                                         │
│     - Key: gc-stage                                                                         │
│       Value: dev                                                                            │
│     - Key: mykey                                                                            │
│       Value: myvalue                                                                        │
│     - Key: Name                                                                             │
│       Value: prod/myapp/db                                                                  │
│                                                                                             │
└─────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                        │
├────────────────────────┬───────────────────────────────────────────────────────────────────┤
│ SecretsManager::Secret │ prod/myapp/db                                                     │
└────────────────────────┴───────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Secret" executed in 4s, 110 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
