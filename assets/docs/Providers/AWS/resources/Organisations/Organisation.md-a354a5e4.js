// docs/Providers/AWS/resources/Organisations/Organisation.md
var frontmatter = {
	"id": "Organisation",
	"title": "Organisation"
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
var contentHtml = `<h1 id="organisation">Organisation</h1>
<p>Provides an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisation</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Organisation&quot;,
    group: &quot;Organisations&quot;,
    name: &quot;mario@mail.com&quot;,
    readOnly: true,
    properties: ({}) => ({
      AvailablePolicyTypes: [
        {
          Status: &quot;ENABLED&quot;,
          Type: &quot;SERVICE_CONTROL_POLICY&quot;,
        },
      ],
      FeatureSet: &quot;ALL&quot;,
      MasterAccountEmail: &quot;mario@mail.com&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Organisation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Organisations"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mario@mail.com"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AvailablePolicyTypes</span>: [
        {
          <span class="hljs-title class_">Status</span>: <span class="hljs-string">"ENABLED"</span>,
          <span class="hljs-title class_">Type</span>: <span class="hljs-string">"SERVICE_CONTROL_POLICY"</span>,
        },
      ],
      <span class="hljs-title class_">FeatureSet</span>: <span class="hljs-string">"ALL"</span>,
      <span class="hljs-title class_">MasterAccountEmail</span>: <span class="hljs-string">"mario@mail.com"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RAM/resource-share">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-organizations/interfaces/createorganizationcommandinput.html">CreateOrganizationCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../RAM/PrincipalAssociation.md">RAM Principal Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Organisation
" style="position: relative;">gc l -t Organisation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Organisations::Organisation from aws                                             │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: fredy@mail.com                                                     │
│ managedByUs: NO                                                                    │
│ live:                                                                              │
│   Arn: arn:aws:organizations::840541460064:organization/o-xs8pjirjbw               │
│   AvailablePolicyTypes:                                                            │
│     - Status: ENABLED                                                              │
│       Type: SERVICE_CONTROL_POLICY                                                 │
│   FeatureSet: ALL                                                                  │
│   Id: o-xs8pjirjbw                                                                 │
│   MasterAccountArn: arn:aws:organizations::840541460064:account/o-xs8pjirjbw/8405… │
│   MasterAccountEmail: fredy@mail.com                                     │
│   MasterAccountId: 840541460064                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────────┬─────────────────────────────────────────────────────┤
│ Organisations::Organisation │ fredy@mail.com                            │
└─────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Organisation&quot; executed in 4s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Organisations::Organisation from aws                                             │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: fredy@mail.com                                                     │
│ managedByUs: NO                                                                    │
│ live:                                                                              │
│   Arn: arn:aws:organizations::840541460064:organization/o-xs8pjirjbw               │
│   AvailablePolicyTypes:                                                            │
│     - Status: ENABLED                                                              │
│       Type: SERVICE_CONTROL_POLICY                                                 │
│   FeatureSet: ALL                                                                  │
│   Id: o-xs8pjirjbw                                                                 │
│   MasterAccountArn: arn:aws:organizations::840541460064:account/o-xs8pjirjbw/8405… │
│   MasterAccountEmail: fredy@mail.com                                     │
│   MasterAccountId: 840541460064                                                    │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────────┬─────────────────────────────────────────────────────┤
│ Organisations::Organisation │ fredy@mail.com                            │
└─────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Organisation" executed in 4s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
