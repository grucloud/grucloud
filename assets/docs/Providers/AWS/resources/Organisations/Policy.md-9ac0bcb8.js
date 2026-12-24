// docs/Providers/AWS/resources/Organisations/Policy.md
var frontmatter = {
	"id": "Policy",
	"title": "Policy"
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="policy">Policy</h1>
<p>Provides an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisation Policy</a></p>
<p>Create a service control policy:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;Organisations&quot;,
    properties: ({}) => ({
      Content: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;Statement2&quot;,
            Effect: &quot;Allow&quot;,
            Action: [&quot;*&quot;],
            Resource: [&quot;*&quot;],
          },
        ],
      },
      Description: &quot;&quot;,
      Name: &quot;my-policy&quot;,
      Type: &quot;SERVICE_CONTROL_POLICY&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Content</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"Statement2"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"*"</span>],
            <span class="hljs-title class_">Resource</span>: [<span class="hljs-string">"*"</span>],
          },
        ],
      },
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-policy"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"SERVICE_CONTROL_POLICY"</span>,
    }),
  },
];
</code></pre>
<p>Create a tag policy:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;Organisations&quot;,
    properties: ({}) => ({
      Content: {
        tags: {
          env: {
            tag_value: {
              &quot;@@assign&quot;: [&quot;prod&quot;, &quot;dev&quot;],
            },
          },
        },
      },
      Description: &quot;My tag policy&quot;,
      Name: &quot;my-tag-policy&quot;,
      Type: &quot;TAG_POLICY&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Content</span>: {
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">env</span>: {
            <span class="hljs-attr">tag_value</span>: {
              <span class="hljs-string">"@@assign"</span>: [<span class="hljs-string">"prod"</span>, <span class="hljs-string">"dev"</span>],
            },
          },
        },
      },
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"My tag policy"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-tag-policy"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"TAG_POLICY"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Organisation/organisations-policy">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-organizations/interfaces/createpolicycommandinput.html">CreatePolicyCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./PolicyAttachment.md">Organisation Policy Attachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Organisations::Policy
" style="position: relative;">gc l -t Organisations::Policy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 Organisations::Policy from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: FullAWSAccess                                                      │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   PolicyId: p-FullAWSAccess                                              │
│   Content:                                                               │
│     Version: 2012-10-17                                                  │
│     Statement:                                                           │
│       - Effect: Allow                                                    │
│         Action: *                                                        │
│         Resource: *                                                      │
│   Arn: arn:aws:organizations::aws:policy/service_control_policy/p-FullA… │
│   AwsManaged: true                                                       │
│   Description: Allows access to every operation                          │
│   Name: FullAWSAccess                                                    │
│   Type: SERVICE_CONTROL_POLICY                                           │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-policy                                                          │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   PolicyId: p-8wt9duu3                                                   │
│   Content:                                                               │
│     Version: 2012-10-17                                                  │
│     Statement:                                                           │
│       - Sid: Statement2                                                  │
│         Effect: Allow                                                    │
│         Action:                                                          │
│           - &quot;*&quot;                                                          │
│         Resource:                                                        │
│           - &quot;*&quot;                                                          │
│   Arn: arn:aws:organizations::840541460064:policy/o-xs8pjirjbw/service_… │
│   AwsManaged: false                                                      │
│   Description:                                                           │
│   Name: my-policy                                                        │
│   Type: SERVICE_CONTROL_POLICY                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: organisations-policy                                        │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: my-policy                                                   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ Organisations::Policy │ FullAWSAccess                                   │
│                       │ my-policy                                       │
└───────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t Organisations::Policy&quot; executed in 3s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 2 Organisations::Policy from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: FullAWSAccess                                                      │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   PolicyId: p-FullAWSAccess                                              │
│   Content:                                                               │
│     Version: 2012-10-17                                                  │
│     Statement:                                                           │
│       - Effect: Allow                                                    │
│         Action: *                                                        │
│         Resource: *                                                      │
│   Arn: arn:aws:organizations::aws:policy/service_control_policy/p-FullA… │
│   AwsManaged: true                                                       │
│   Description: Allows access to every operation                          │
│   Name: FullAWSAccess                                                    │
│   Type: SERVICE_CONTROL_POLICY                                           │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-policy                                                          │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   PolicyId: p-8wt9duu3                                                   │
│   Content:                                                               │
│     Version: 2012-10-17                                                  │
│     Statement:                                                           │
│       - Sid: Statement2                                                  │
│         Effect: Allow                                                    │
│         Action:                                                          │
│           - "*"                                                          │
│         Resource:                                                        │
│           - "*"                                                          │
│   Arn: arn:aws:organizations::840541460064:policy/o-xs8pjirjbw/service_… │
│   AwsManaged: false                                                      │
│   Description:                                                           │
│   Name: my-policy                                                        │
│   Type: SERVICE_CONTROL_POLICY                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: organisations-policy                                        │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: my-policy                                                   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ Organisations::Policy │ FullAWSAccess                                   │
│                       │ my-policy                                       │
└───────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t Organisations::Policy" executed in 3s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
