// docs/Providers/AWS/resources/IAM/Policy.md
var frontmatter = {
	"id": "Policy",
	"title": "Policy"
};
var toc = { "children": [
	{
		"value": "Attach a policy to a role",
		"id": "attach-a-policy-to-a-role",
		"level": 3,
		"children": []
	},
	{
		"value": "Attach a read only policy to a role",
		"id": "attach-a-read-only-policy-to-a-role",
		"level": 3,
		"children": []
	},
	{
		"value": "Attach a policy to a user",
		"id": "attach-a-policy-to-a-user",
		"level": 3,
		"children": []
	},
	{
		"value": "Attach a policy to a group",
		"id": "attach-a-policy-to-a-group",
		"level": 3,
		"children": []
	},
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="policy">Policy</h1>
<p>Provides an Iam Policy.</p>
<p>The examples below create or reference a policy, and add it to a role, a user or a group.</p>
<h3 id="attach-a-policy-to-a-role">Attach a policy to a role</h3>
<p>Let's create a policy and a user, the policy is attached to the user via the <em>dependencies</em> field:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;policy-allow-ec2&quot;,
    properties: ({}) => ({
      PolicyName: &quot;policy-allow-ec2&quot;,
      PolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Action: [&quot;s3:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
          {
            Action: [&quot;sqs:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow ec2:Describe&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"policy-allow-ec2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">"policy-allow-ec2"</span>,
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"s3:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"sqs:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow ec2:Describe"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-read-only-policy-to-a-role">Attach a read only policy to a role</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;service-role/AmazonEC2ContainerServiceforEC2Role&quot;,
    readOnly: true,
    properties: ({}) => ({
      Arn: &quot;arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"service-role/AmazonEC2ContainerServiceforEC2Role"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Arn</span>: <span class="hljs-string">"arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-policy-to-a-user">Attach a policy to a user</h3>
<p>Let's create a policy and attach it to the user:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;IAM&quot;,
    name: &quot;Alice&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
    }),
    dependencies: () => ({
      policies: [&quot;myPolicy-to-user&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;myPolicy-to-user&quot;,
    properties: ({}) => ({
      PolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Action: [&quot;s3:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow ec2:Describe&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"User"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"Alice"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-user"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPolicy-to-user"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"s3:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow ec2:Describe"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-policy-to-a-group">Attach a policy to a group</h3>
<p>Let's create a policy and attach it to the group:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Group&quot;,
    group: &quot;IAM&quot;,
    name: &quot;Admin&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
    }),
    dependencies: () => ({
      policies: [&quot;myPolicy-to-group&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;myPolicy-to-group&quot;,
    properties: ({}) => ({
      PolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Action: [&quot;s3:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow ec2:Describe&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Group"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"Admin"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-group"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPolicy-to-group"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"s3:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow ec2:Describe"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam-policy/">Policies attached to a role</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">Policies attached to roles, users and groups</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/createpolicycommandinput.html">CreatePolicyCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Role.md">Iam Role</a></li>
<li><a href="./User.md">Iam User</a></li>
<li><a href="./Group.md">Iam Group</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Policy
" style="position: relative;">gc l -t Policy
</code></pre>
<pre><code class="language-txts hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 1 IAM::Policy from aws                                           │
├──────────────────────────────────────────────────────────────────┤
│ name: policy-allow-ec2                                           │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   PolicyName: policy-allow-ec2                                   │
│   PolicyId: ANPA4HNBM2ZQAGCMR7RQ7                                │
│   Arn: arn:aws:iam::840541460064:policy/policy-allow-ec2         │
│   Path: /                                                        │
│   DefaultVersionId: v1                                           │
│   AttachmentCount: 1                                             │
│   PermissionsBoundaryUsageCount: 0                               │
│   IsAttachable: true                                             │
│   Description: Allow ec2:Describe                                │
│   CreateDate: 2022-03-09T03:27:14.000Z                           │
│   UpdateDate: 2022-03-09T03:27:14.000Z                           │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: @grucloud/example-aws-iam-policy                    │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: Name                                                  │
│       Value: policy-allow-ec2                                    │
│   Versions:                                                      │
│     -                                                            │
│       VersionId: v1                                              │
│       IsDefaultVersion: true                                     │
│       CreateDate: 2022-03-09T03:27:14.000Z                       │
│   EntitiesForPolicy:                                             │
│     PolicyGroups: []                                             │
│     PolicyUsers: []                                              │
│     PolicyRoles:                                                 │
│       - RoleName: role-4-policies                                │
│         RoleId: AROA4HNBM2ZQKH7QZEALS                            │
│   PolicyDocument:                                                │
│     Version: 2012-10-17                                          │
│     Statement:                                                   │
│       - Action:                                                  │
│           - &quot;s3:*&quot;                                               │
│         Effect: Allow                                            │
│         Resource: *                                              │
│       - Action:                                                  │
│           - &quot;sqs:*&quot;                                              │
│         Effect: Allow                                            │
│         Resource: *                                              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├─────────────┬───────────────────────────────────────────────────┤
│ IAM::Policy │ policy-allow-ec2                                  │
└─────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Policy&quot; executed in 5s, 143 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 1 IAM::Policy from aws                                           │
├──────────────────────────────────────────────────────────────────┤
│ name: policy-allow-ec2                                           │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   PolicyName: policy-allow-ec2                                   │
│   PolicyId: ANPA4HNBM2ZQAGCMR7RQ7                                │
│   Arn: arn:aws:iam::840541460064:policy/policy-allow-ec2         │
│   Path: /                                                        │
│   DefaultVersionId: v1                                           │
│   AttachmentCount: 1                                             │
│   PermissionsBoundaryUsageCount: 0                               │
│   IsAttachable: true                                             │
│   Description: Allow ec2:Describe                                │
│   CreateDate: 2022-03-09T03:27:14.000Z                           │
│   UpdateDate: 2022-03-09T03:27:14.000Z                           │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: @grucloud/example-aws-iam-policy                    │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: Name                                                  │
│       Value: policy-allow-ec2                                    │
│   Versions:                                                      │
│     -                                                            │
│       VersionId: v1                                              │
│       IsDefaultVersion: true                                     │
│       CreateDate: 2022-03-09T03:27:14.000Z                       │
│   EntitiesForPolicy:                                             │
│     PolicyGroups: []                                             │
│     PolicyUsers: []                                              │
│     PolicyRoles:                                                 │
│       - RoleName: role-4-policies                                │
│         RoleId: AROA4HNBM2ZQKH7QZEALS                            │
│   PolicyDocument:                                                │
│     Version: 2012-10-17                                          │
│     Statement:                                                   │
│       - Action:                                                  │
│           - "s3:*"                                               │
│         Effect: Allow                                            │
│         Resource: *                                              │
│       - Action:                                                  │
│           - "sqs:*"                                              │
│         Effect: Allow                                            │
│         Resource: *                                              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├─────────────┬───────────────────────────────────────────────────┤
│ IAM::Policy │ policy-allow-ec2                                  │
└─────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Policy" executed in 5s, 143 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
