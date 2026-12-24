// docs/Providers/AWS/resources/IAM/InstanceProfile.md
var frontmatter = {
	"id": "InstanceProfile",
	"title": "Instance Profile"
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
var contentHtml = `<h1 id="instance-profile">Instance Profile</h1>
<p>Provides an Iam Instance Profile.</p>
<p>The following example create an instance profile, a role attached to this instance profile, and create an ec2 instance under this profile:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Instance&quot;,
    group: &quot;EC2&quot;,
    name: &quot;web-iam&quot;,
    properties: ({ config }) => ({
      InstanceType: &quot;t2.micro&quot;,
      ImageId: &quot;ami-02e136e904f3da870&quot;,
      Placement: {
        AvailabilityZone: \`\${config.region}d\`,
      },
    }),
    dependencies: () => ({
      iamInstanceProfile: &quot;my-profile&quot;,
    }),
  },
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    name: &quot;role-allow-assume-role&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;ec2.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
    }),
    dependencies: () => ({
      policies: [&quot;AmazonEKSWorkerNodePolicy&quot;, &quot;myPolicy-to-role&quot;],
    }),
  },
  {
    type: &quot;InstanceProfile&quot;,
    group: &quot;IAM&quot;,
    name: &quot;my-profile&quot;,
    dependencies: () => ({
      roles: [&quot;role-allow-assume-role&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Instance"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"web-iam"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">InstanceType</span>: <span class="hljs-string">"t2.micro"</span>,
      <span class="hljs-title class_">ImageId</span>: <span class="hljs-string">"ami-02e136e904f3da870"</span>,
      <span class="hljs-title class_">Placement</span>: {
        <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>d\`</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">iamInstanceProfile</span>: <span class="hljs-string">"my-profile"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"role-allow-assume-role"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"ec2.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"AmazonEKSWorkerNodePolicy"</span>, <span class="hljs-string">"myPolicy-to-role"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"InstanceProfile"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-profile"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">roles</span>: [<span class="hljs-string">"role-allow-assume-role"</span>],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AutoScaling/autoScalingGroup">AutoScaling autoscaling</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/LaunchTemplate/launchTemplate-simple">EC2 launchTemplate</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ECS/ecs-simple">ECS ecs-simple</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/createinstanceprofilecommandinput.html">CreateInstanceProfileCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Role.md">Iam Role</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../EC2/Instance.md">EC2 Instance</a></li>
<li><a href="../EC2/LaunchTemplate.md">LaunchTemplate</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t IAM::InstanceProfile
" style="position: relative;">gc l -t IAM::InstanceProfile
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::InstanceProfile from aws                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-profile                                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Path: /                                                                 │
│   InstanceProfileName: my-profile                                         │
│   InstanceProfileId: AIPA4HNBM2ZQAMVDBBTM6                                │
│   Arn: arn:aws:iam::840541460064:instance-profile/my-profile              │
│   CreateDate: 2022-08-05T21:59:31.000Z                                    │
│   Roles:                                                                  │
│     - Path: /                                                             │
│       RoleName: role-allow-assume-role                                    │
│       RoleId: AROA4HNBM2ZQH7AP3SMUU                                       │
│       Arn: arn:aws:iam::840541460064:role/role-allow-assume-role          │
│       CreateDate: 2022-08-05T21:59:29.000Z                                │
│       AssumeRolePolicyDocument: %7B%22Version%22%3A%222012-10-17%22%2C%2… │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-iam                                    │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: my-profile                                                   │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────┬───────────────────────────────────────────────────┤
│ IAM::InstanceProfile │ my-profile                                        │
└──────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t IAM::InstanceProfile&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 IAM::InstanceProfile from aws                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-profile                                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Path: /                                                                 │
│   InstanceProfileName: my-profile                                         │
│   InstanceProfileId: AIPA4HNBM2ZQAMVDBBTM6                                │
│   Arn: arn:aws:iam::840541460064:instance-profile/my-profile              │
│   CreateDate: 2022-08-05T21:59:31.000Z                                    │
│   Roles:                                                                  │
│     - Path: /                                                             │
│       RoleName: role-allow-assume-role                                    │
│       RoleId: AROA4HNBM2ZQH7AP3SMUU                                       │
│       Arn: arn:aws:iam::840541460064:role/role-allow-assume-role          │
│       CreateDate: 2022-08-05T21:59:29.000Z                                │
│       AssumeRolePolicyDocument: %7B%22Version%22%3A%222012-10-17%22%2C%2… │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-iam                                    │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: my-profile                                                   │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────┬───────────────────────────────────────────────────┤
│ IAM::InstanceProfile │ my-profile                                        │
└──────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t IAM::InstanceProfile" executed in 4s, 100 MB
</code></pre>
<h3 id="aws-cli">AWS CLI</h3>
<p>List all iam instances profile</p>
<pre><code data-code="aws iam list-instance-profiles

" class="hljs" style="position: relative;">aws iam list-instance-profiles

</code></pre>
<p>Delete an instance profile</p>
<pre><code data-code="aws iam delete-instance-profile --instance-profile-name ExampleInstanceProfile
" class="hljs" style="position: relative;">aws iam delete-instance-profile --instance-profile-name ExampleInstanceProfile
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
