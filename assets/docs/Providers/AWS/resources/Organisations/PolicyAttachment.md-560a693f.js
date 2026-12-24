// docs/Providers/AWS/resources/Organisations/PolicyAttachment.md
var frontmatter = {
	"id": "PolicyAttachment",
	"title": "Policy Attachment"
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
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="policy-attachment">Policy Attachment</h1>
<p>Provides an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisation Policy Attachment</a></p>
<p>Attach a policy to an organisational unit:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PolicyAttachment&quot;,
    group: &quot;Organisations&quot;,
    dependencies: ({}) => ({
      policy: &quot;my-policy&quot;,
      organisationalUnit: &quot;my-ou&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PolicyAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">policy</span>: <span class="hljs-string">"my-policy"</span>,
      <span class="hljs-attr">organisationalUnit</span>: <span class="hljs-string">"my-ou"</span>,
    }),
  },
];
</code></pre>
<p>Attach a policy to an account:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PolicyAttachment&quot;,
    group: &quot;Organisations&quot;,
    dependencies: ({}) => ({
      policy: &quot;my-policy&quot;,
      account: &quot;test account&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PolicyAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">policy</span>: <span class="hljs-string">"my-policy"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"test account"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-organizations/interfaces/attachpolicycommandinput.html">AttachPolicyCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Policy.md">Organisations Policy</a></li>
<li><a href="./Account.md">Organisations Account</a></li>
<li><a href="./Root.md">Organisations Root</a></li>
<li><a href="./OrganisationalUnit.md">Organisations Organisational Unit</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Organisations::PolicyAttachment
" style="position: relative;">gc l -t Organisations::PolicyAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 4/4
┌──────────────────────────────────────────────────────────────────────────┐
│ 9 Organisations::PolicyAttachment from aws                               │
├──────────────────────────────────────────────────────────────────────────┤
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:account/o-xs8pjirjbw/1614084… │
│   Name: grucloud app                                                     │
│   TargetId: 161408406883                                                 │
│   Type: ACCOUNT                                                          │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::my-ou                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-ad28… │
│   Name: my-ou                                                            │
│   TargetId: ou-941x-ad28nn1v                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::myapp-uat                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-kf4a… │
│   Name: myapp-uat                                                        │
│   TargetId: ou-941x-kf4a0pm7                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::Root                                 │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:root/o-xs8pjirjbw/r-941x      │
│   Name: Root                                                             │
│   TargetId: r-941x                                                       │
│   Type: ROOT                                                             │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::my-policy::my-ou                                    │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-ad28… │
│   Name: my-ou                                                            │
│   TargetId: ou-941x-ad28nn1v                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-8wt9duu3                                                   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────────┬───────────────────────────────────────┤
│ Organisations::PolicyAttachment │ policy-attach::FullAWSAccess::161408… │
│                                 │ policy-attach::FullAWSAccess::my-ou   │
│                                 │ policy-attach::FullAWSAccess::Root    │
│                                 │ policy-attach::my-policy::my-ou       │
└─────────────────────────────────┴───────────────────────────────────────┘
9 resources, 1 type, 1 provider
Command &quot;gc l -t Organisations::PolicyAttachment&quot; executed in 8s, 101 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 4/4
┌──────────────────────────────────────────────────────────────────────────┐
│ 9 Organisations::PolicyAttachment from aws                               │
├──────────────────────────────────────────────────────────────────────────┤
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:account/o-xs8pjirjbw/1614084… │
│   Name: grucloud app                                                     │
│   TargetId: 161408406883                                                 │
│   Type: ACCOUNT                                                          │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::my-ou                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-ad28… │
│   Name: my-ou                                                            │
│   TargetId: ou-941x-ad28nn1v                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::myapp-uat                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-kf4a… │
│   Name: myapp-uat                                                        │
│   TargetId: ou-941x-kf4a0pm7                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::FullAWSAccess::Root                                 │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:root/o-xs8pjirjbw/r-941x      │
│   Name: Root                                                             │
│   TargetId: r-941x                                                       │
│   Type: ROOT                                                             │
│   PolicyId: p-FullAWSAccess                                              │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: policy-attach::my-policy::my-ou                                    │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   Arn: arn:aws:organizations::840541460065:ou/o-xs8pjirjbw/ou-941x-ad28… │
│   Name: my-ou                                                            │
│   TargetId: ou-941x-ad28nn1v                                             │
│   Type: ORGANIZATIONAL_UNIT                                              │
│   PolicyId: p-8wt9duu3                                                   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├─────────────────────────────────┬───────────────────────────────────────┤
│ Organisations::PolicyAttachment │ policy-attach::FullAWSAccess::161408… │
│                                 │ policy-attach::FullAWSAccess::my-ou   │
│                                 │ policy-attach::FullAWSAccess::Root    │
│                                 │ policy-attach::my-policy::my-ou       │
└─────────────────────────────────┴───────────────────────────────────────┘
9 resources, 1 type, 1 provider
Command "gc l -t Organisations::PolicyAttachment" executed in 8s, 101 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
