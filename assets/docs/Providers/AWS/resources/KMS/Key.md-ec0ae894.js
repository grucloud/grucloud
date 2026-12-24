// docs/Providers/AWS/resources/KMS/Key.md
var frontmatter = {
	"id": "Key",
	"title": "Key"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": [{
			"value": "Symmetric key",
			"id": "symmetric-key",
			"level": 3,
			"children": []
		}]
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
var contentHtml = `<h1 id="key">Key</h1>
<p>Manages a <a href="https://console.aws.amazon.com/kms/home?#/kms/keys">Customer Master Key</a>.</p>
<h2 id="example">Example</h2>
<h3 id="symmetric-key">Symmetric key</h3>
<p>Create a symmetric key, for instance used by an <a href="../EKS/Cluster.md">EKS Cluster</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Key&quot;,
    group: &quot;KMS&quot;,
    name: &quot;kms-key-aws-hub-and-spoke-demo-test&quot;,
    properties: ({ config }) => ({
      Description: &quot;KMS Logs Key&quot;,
      Policy: {
        Version: &quot;2012-10-17&quot;,
        Id: &quot;key-default-1&quot;,
        Statement: [
          {
            Sid: &quot;Enable IAM User Permissions&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              AWS: \`arn:aws:iam::\${config.accountId()}:root\`,
            },
            Action: &quot;kms:*&quot;,
            Resource: \`*\`,
          },
          {
            Sid: &quot;Enable KMS to be used by CloudWatch Logs&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: \`logs.\${config.region}.amazonaws.com\`,
            },
            Action: [
              &quot;kms:Encrypt*&quot;,
              &quot;kms:Decrypt*&quot;,
              &quot;kms:ReEncrypt*&quot;,
              &quot;kms:GenerateDataKey*&quot;,
              &quot;kms:Describe*&quot;,
            ],
            Resource: \`*\`,
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Key"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"KMS"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"kms-key-aws-hub-and-spoke-demo-test"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"KMS Logs Key"</span>,
      <span class="hljs-title class_">Policy</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Id</span>: <span class="hljs-string">"key-default-1"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"Enable IAM User Permissions"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-attr">AWS</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:root\`</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"kms:*"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`*\`</span>,
          },
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"Enable KMS to be used by CloudWatch Logs"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">\`logs.<span class="hljs-subst">\${config.region}</span>.amazonaws.com\`</span>,
            },
            <span class="hljs-title class_">Action</span>: [
              <span class="hljs-string">"kms:Encrypt*"</span>,
              <span class="hljs-string">"kms:Decrypt*"</span>,
              <span class="hljs-string">"kms:ReEncrypt*"</span>,
              <span class="hljs-string">"kms:GenerateDataKey*"</span>,
              <span class="hljs-string">"kms:Describe*"</span>,
            ],
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`*\`</span>,
          },
        ],
      },
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/KMS/symmetric/resources.js">simple symmetric key</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-kms/interfaces/createkeycommandinput.html">CreateKeyCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../AppRunner/Service.md">AppRunner Service</a></li>
<li><a href="../Backup/Vault.md">Backup Vault</a></li>
<li><a href="../CloudTrail/Trail.md">CloudTrail Trail</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../DynamoDB/Table.md">DynamoDB Table</a></li>
<li><a href="../ECR/Repository.md">ECR Repository</a></li>
<li><a href="../ECS/Cluster.md">ECS Cluster</a></li>
<li><a href="../EKS/Cluster.md">EKS Cluster</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
<li><a href="../MSK/ClusterV2.md">MSK ClusterV2</a></li>
<li><a href="../RDS/DBInstance.md">RDS DBInstance</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
<li><a href="../SSM/Parameter.md">SSM Parameter</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Key
" style="position: relative;">gc l -t Key
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────┐
│ 8 KMS::Key from aws                                                   │
├───────────────────────────────────────────────────────────────────────┤
│ name: alias/aws/acm                                                   │
│ managedByUs: NO                                                       │
│ live:                                                                 │
│   AWSAccountId: 548529576214                                          │
│   Arn: arn:aws:kms:us-east-1:548529576214:key/46844236-3719-4f30-88b… │
│   CreationDate: 2022-05-04T19:28:57.475Z                              │
│   CustomerMasterKeySpec: SYMMETRIC_DEFAULT                            │
│   Description: Default key that protects my ACM private keys when no… │
│   Enabled: true                                                       │
│   EncryptionAlgorithms:                                               │
│     - &quot;SYMMETRIC_DEFAULT&quot;                                             │
│   KeyId: 46844236-3719-4f30-88b2-a70e2671ca8e                         │
│   KeyManager: AWS                                                     │
│   KeySpec: SYMMETRIC_DEFAULT                                          │
│   KeyState: Enabled                                                   │
│   KeyUsage: ENCRYPT_DECRYPT                                           │
│   MultiRegion: false                                                  │
│   Origin: AWS_KMS                                                     │
│   Policy:                                                             │
│     Version: 2012-10-17                                               │
│     Id: auto-acm-4                                                    │
│     Statement:                                                        │
│       - Sid: Allow creation of decryption grants                      │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:CreateGrant                                       │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│           ForAllValues:StringEquals:                                  │
│             kms:GrantOperations: Decrypt                              │
│           Bool:                                                       │
│             kms:GrantIsForAWSResource: true                           │
│       - Sid: Allow creation of encryption grant                       │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:CreateGrant                                       │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│           ForAllValues:StringEquals:                                  │
│             kms:GrantOperations:                                      │
│               - &quot;Encrypt&quot;                                             │
│               - &quot;ReEncryptFrom&quot;                                       │
│               - &quot;ReEncryptTo&quot;                                         │
│           Bool:                                                       │
│             kms:GrantIsForAWSResource: true                           │
│       - Sid: Allowed operations for the key owner                     │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action:                                                       │
│           - &quot;kms:DescribeKey&quot;                                         │
│           - &quot;kms:ListGrants&quot;                                          │
│           - &quot;kms:RevokeGrant&quot;                                         │
│           - &quot;kms:GetKeyPolicy&quot;                                        │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│       - Sid: Deny re-encryption to any other key                      │
│         Effect: Deny                                                  │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:ReEncrypt*                                        │
│         Resource: *                                                   │
│         Condition:                                                    │
│           Bool:                                                       │
│             kms:ReEncryptOnSameKey: false                             │
│       - Sid: Allow decrypt                                            │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:Decrypt                                           │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│   Alias: alias/aws/acm                                                │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────┐
│ 8 KMS::Key from aws                                                   │
├───────────────────────────────────────────────────────────────────────┤
│ name: alias/aws/acm                                                   │
│ managedByUs: NO                                                       │
│ live:                                                                 │
│   AWSAccountId: 548529576214                                          │
│   Arn: arn:aws:kms:us-east-1:548529576214:key/46844236-3719-4f30-88b… │
│   CreationDate: 2022-05-04T19:28:57.475Z                              │
│   CustomerMasterKeySpec: SYMMETRIC_DEFAULT                            │
│   Description: Default key that protects my ACM private keys when no… │
│   Enabled: true                                                       │
│   EncryptionAlgorithms:                                               │
│     - "SYMMETRIC_DEFAULT"                                             │
│   KeyId: 46844236-3719-4f30-88b2-a70e2671ca8e                         │
│   KeyManager: AWS                                                     │
│   KeySpec: SYMMETRIC_DEFAULT                                          │
│   KeyState: Enabled                                                   │
│   KeyUsage: ENCRYPT_DECRYPT                                           │
│   MultiRegion: false                                                  │
│   Origin: AWS_KMS                                                     │
│   Policy:                                                             │
│     Version: 2012-10-17                                               │
│     Id: auto-acm-4                                                    │
│     Statement:                                                        │
│       - Sid: Allow creation of decryption grants                      │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:CreateGrant                                       │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│           ForAllValues:StringEquals:                                  │
│             kms:GrantOperations: Decrypt                              │
│           Bool:                                                       │
│             kms:GrantIsForAWSResource: true                           │
│       - Sid: Allow creation of encryption grant                       │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:CreateGrant                                       │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│           ForAllValues:StringEquals:                                  │
│             kms:GrantOperations:                                      │
│               - "Encrypt"                                             │
│               - "ReEncryptFrom"                                       │
│               - "ReEncryptTo"                                         │
│           Bool:                                                       │
│             kms:GrantIsForAWSResource: true                           │
│       - Sid: Allowed operations for the key owner                     │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action:                                                       │
│           - "kms:DescribeKey"                                         │
│           - "kms:ListGrants"                                          │
│           - "kms:RevokeGrant"                                         │
│           - "kms:GetKeyPolicy"                                        │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│       - Sid: Deny re-encryption to any other key                      │
│         Effect: Deny                                                  │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:ReEncrypt*                                        │
│         Resource: *                                                   │
│         Condition:                                                    │
│           Bool:                                                       │
│             kms:ReEncryptOnSameKey: false                             │
│       - Sid: Allow decrypt                                            │
│         Effect: Allow                                                 │
│         Principal:                                                    │
│           AWS: *                                                      │
│         Action: kms:Decrypt                                           │
│         Resource: *                                                   │
│         Condition:                                                    │
│           StringEquals:                                               │
│             kms:CallerAccount: 548529576214                           │
│             kms:ViaService: acm.us-east-1.amazonaws.com               │
│   Alias: alias/aws/acm                                                │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
