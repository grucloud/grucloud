// docs/Providers/AWS/resources/RDS/DBProxy.md
var frontmatter = {
	"id": "DBProxy",
	"title": "DB Proxy"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="db-proxy">DB Proxy</h1>
<p>Manages a <a href="https://console.aws.amazon.com/rds/home?#databases:">DB Proxy</a>.</p>
<h2 id="example">Example</h2>
<p>Deploy a DB Proxy:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DBProxy&quot;,
    group: &quot;RDS&quot;,
    properties: ({ getId }) => ({
      DBProxyName: &quot;rds-proxy&quot;,
      EngineFamily: &quot;MYSQL&quot;,
      Auth: [
        {
          AuthScheme: &quot;SECRETS&quot;,
          SecretArn: \`\${getId({
            type: &quot;Secret&quot;,
            group: &quot;SecretsManager&quot;,
            name: &quot;sam-app-cluster-secret&quot;,
          })}\`,
          IAMAuth: &quot;REQUIRED&quot;,
        },
      ],
      RequireTLS: true,
      IdleClientTimeout: 120,
      DebugLogging: false,
    }),
    dependencies: ({}) => ({
      subnets: [
        &quot;sam-app-vpc::sam-app-prv-sub-1&quot;,
        &quot;sam-app-vpc::sam-app-prv-sub-2&quot;,
        &quot;sam-app-vpc::sam-app-prv-sub-3&quot;,
      ],
      securityGroups: [&quot;sg::sam-app-vpc::sam-app-database-sg&quot;],
      secrets: [&quot;sam-app-cluster-secret&quot;],
      role: &quot;sam-app-dbProxyRole-1BMIN3H39UUK3&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DBProxy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RDS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">DBProxyName</span>: <span class="hljs-string">"rds-proxy"</span>,
      <span class="hljs-title class_">EngineFamily</span>: <span class="hljs-string">"MYSQL"</span>,
      <span class="hljs-title class_">Auth</span>: [
        {
          <span class="hljs-title class_">AuthScheme</span>: <span class="hljs-string">"SECRETS"</span>,
          <span class="hljs-title class_">SecretArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Secret"</span>,
            group: <span class="hljs-string">"SecretsManager"</span>,
            name: <span class="hljs-string">"sam-app-cluster-secret"</span>,
          })}</span>\`</span>,
          <span class="hljs-title class_">IAMAuth</span>: <span class="hljs-string">"REQUIRED"</span>,
        },
      ],
      <span class="hljs-title class_">RequireTLS</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">IdleClientTimeout</span>: <span class="hljs-number">120</span>,
      <span class="hljs-title class_">DebugLogging</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"sam-app-vpc::sam-app-prv-sub-1"</span>,
        <span class="hljs-string">"sam-app-vpc::sam-app-prv-sub-2"</span>,
        <span class="hljs-string">"sam-app-vpc::sam-app-prv-sub-3"</span>,
      ],
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::sam-app-vpc::sam-app-database-sg"</span>],
      <span class="hljs-attr">secrets</span>: [<span class="hljs-string">"sam-app-cluster-secret"</span>],
      <span class="hljs-attr">role</span>: <span class="hljs-string">"sam-app-dbProxyRole-1BMIN3H39UUK3"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-rds/interfaces/createdbproxycommandinput.html">CreateDBProxyCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./DBSubnetGroup.md">RDS DB Subnet Group</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t RDS::DBProxy
" style="position: relative;">gc l -t RDS::DBProxy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBProxy from aws                                                                 │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: rds-proxy                                                                         │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   DBProxyName: rds-proxy                                                                │
│   DBProxyArn: arn:aws:rds:us-east-1:840541460064:db-proxy:prx-01e07ebe609058600         │
│   Status: available                                                                     │
│   EngineFamily: MYSQL                                                                   │
│   VpcId: vpc-0713c5a59061b6616                                                          │
│   VpcSecurityGroupIds:                                                                  │
│     - &quot;sg-0aff4515ca0c4cb9f&quot;                                                            │
│   VpcSubnetIds:                                                                         │
│     - &quot;subnet-0ccf1b240ac0d4a19&quot;                                                        │
│     - &quot;subnet-0fb3a61f1d586614e&quot;                                                        │
│     - &quot;subnet-01a0cba4a453af7d8&quot;                                                        │
│   Auth:                                                                                 │
│     -                                                                                   │
│       AuthScheme: SECRETS                                                               │
│       SecretArn: arn:aws:secretsmanager:us-east-1:840541460064:secret:sam-app-cluster-… │
│       IAMAuth: REQUIRED                                                                 │
│   RoleArn: arn:aws:iam::840541460064:role/sam-app-dbProxyRole-1BMIN3H39UUK3             │
│   Endpoint: rds-proxy.proxy-c8mtxauy5ngp.us-east-1.rds.amazonaws.com                    │
│   RequireTLS: true                                                                      │
│   IdleClientTimeout: 120                                                                │
│   DebugLogging: false                                                                   │
│   CreatedDate: 2022-07-31T10:43:24.093Z                                                 │
│   UpdatedDate: 2022-07-31T10:47:21.893Z                                                 │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: apigw-http-api-lambda-rds-proxy                                            │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: Name                                                                         │
│       Value: rds-proxy                                                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├──────────────┬─────────────────────────────────────────────────────────────────────────┤
│ RDS::DBProxy │ rds-proxy                                                               │
└──────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t RDS::DBProxy&quot; executed in 5s, 112 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBProxy from aws                                                                 │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: rds-proxy                                                                         │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   DBProxyName: rds-proxy                                                                │
│   DBProxyArn: arn:aws:rds:us-east-1:840541460064:db-proxy:prx-01e07ebe609058600         │
│   Status: available                                                                     │
│   EngineFamily: MYSQL                                                                   │
│   VpcId: vpc-0713c5a59061b6616                                                          │
│   VpcSecurityGroupIds:                                                                  │
│     - "sg-0aff4515ca0c4cb9f"                                                            │
│   VpcSubnetIds:                                                                         │
│     - "subnet-0ccf1b240ac0d4a19"                                                        │
│     - "subnet-0fb3a61f1d586614e"                                                        │
│     - "subnet-01a0cba4a453af7d8"                                                        │
│   Auth:                                                                                 │
│     -                                                                                   │
│       AuthScheme: SECRETS                                                               │
│       SecretArn: arn:aws:secretsmanager:us-east-1:840541460064:secret:sam-app-cluster-… │
│       IAMAuth: REQUIRED                                                                 │
│   RoleArn: arn:aws:iam::840541460064:role/sam-app-dbProxyRole-1BMIN3H39UUK3             │
│   Endpoint: rds-proxy.proxy-c8mtxauy5ngp.us-east-1.rds.amazonaws.com                    │
│   RequireTLS: true                                                                      │
│   IdleClientTimeout: 120                                                                │
│   DebugLogging: false                                                                   │
│   CreatedDate: 2022-07-31T10:43:24.093Z                                                 │
│   UpdatedDate: 2022-07-31T10:47:21.893Z                                                 │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: apigw-http-api-lambda-rds-proxy                                            │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: Name                                                                         │
│       Value: rds-proxy                                                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├──────────────┬─────────────────────────────────────────────────────────────────────────┤
│ RDS::DBProxy │ rds-proxy                                                               │
└──────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t RDS::DBProxy" executed in 5s, 112 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
