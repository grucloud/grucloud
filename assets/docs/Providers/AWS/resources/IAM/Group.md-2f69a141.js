// docs/Providers/AWS/resources/IAM/Group.md
var frontmatter = {
	"id": "Group",
	"title": "Group"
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
		"value": "AWS CLI",
		"id": "aws-cli",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="group">Group</h1>
<p>Provides an Iam Group.</p>
<p>This example creates a group called Admin, creates a user and add it to the group, create a policy and attach it to the group.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;User&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      UserName: &quot;Alice&quot;,
    }),
    dependencies: () => ({
      iamGroups: [&quot;Admin&quot;],
      policies: [&quot;myPolicy-to-user&quot;],
    }),
  },
  {
    type: &quot;Group&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      GroupName: &quot;Admin&quot;,
    }),
    dependencies: () => ({
      policies: [&quot;myPolicy-to-group&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      PolicyName: &quot;myPolicy-to-user&quot;,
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
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">UserName</span>: <span class="hljs-string">"Alice"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">iamGroups</span>: [<span class="hljs-string">"Admin"</span>],
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-user"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Group"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">GroupName</span>: <span class="hljs-string">"Admin"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"myPolicy-to-group"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">"myPolicy-to-user"</span>,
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
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/creategroupcommandinput.html">CreateGroupCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Policy.md">Iam Policy</a></li>
<li><a href="./User.md">Iam User</a></li>
<li><a href="../RAM/PrincipalAssociation.md">RAM Principal Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t IAM::Group
" style="position: relative;">gc l -t IAM::Group
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::Group from aws                                                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-group                                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Path: /                                                                 │
│   GroupName: my-group                                                     │
│   GroupId: AGPA4HNBM2ZQP3YGZT4ZV                                          │
│   Arn: arn:aws:iam::840541460064:group/my-group                           │
│   CreateDate: 2022-08-05T21:55:07.000Z                                    │
│   AttachedPolicies:                                                       │
│     - PolicyName: AmazonEC2ReadOnlyAccess                                 │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────┬─────────────────────────────────────────────────────────────┤
│ IAM::Group │ my-group                                                    │
└────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t IAM::Group&quot; executed in 6s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::Group from aws                                                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-group                                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Path: /                                                                 │
│   GroupName: my-group                                                     │
│   GroupId: AGPA4HNBM2ZQP3YGZT4ZV                                          │
│   Arn: arn:aws:iam::840541460064:group/my-group                           │
│   CreateDate: 2022-08-05T21:55:07.000Z                                    │
│   AttachedPolicies:                                                       │
│     - PolicyName: AmazonEC2ReadOnlyAccess                                 │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess          │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────┬─────────────────────────────────────────────────────────────┤
│ IAM::Group │ my-group                                                    │
└────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t IAM::Group" executed in 6s, 100 MB
</code></pre>
<h3 id="aws-cli">AWS CLI</h3>
<p>List all iam groups</p>
<pre><code data-code="aws iam list-groups
" class="hljs" style="position: relative;">aws iam list-groups
</code></pre>
<p>Delete a group:</p>
<pre><code data-code="aws iam delete-group --group-name Admin
" class="hljs" style="position: relative;">aws iam delete-group --group-name Admin
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
