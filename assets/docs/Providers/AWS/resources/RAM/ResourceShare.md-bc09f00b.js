// docs/Providers/AWS/resources/RAM/ResourceShare.md
var frontmatter = {
	"id": "ResourceShare",
	"title": "Resource Share"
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
var contentHtml = `<h1 id="resource-share">Resource Share</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ram/home?#Home:">RAM Resource Share</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ResourceShare&quot;,
    group: &quot;RAM&quot;,
    properties: ({}) => ({
      allowExternalPrincipals: false,
      featureSet: &quot;STANDARD&quot;,
      name: &quot;ipam-org-share&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourceShare"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">allowExternalPrincipals</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-attr">featureSet</span>: <span class="hljs-string">"STANDARD"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"ipam-org-share"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RAM/resource-share">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-network-hub</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ram/interfaces/createresourcesharecommandinput.html">CreateResourceShareCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../RAM/ResourceAssociation.md">RAM Resource Association</a></li>
<li><a href="../RAM/PrincipalAssociation.md">RAM Principal Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t RAM::ResourceShare
" style="position: relative;">gc l -t RAM::ResourceShare
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 RAM::ResourceShare from aws                                             │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-share                                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   allowExternalPrincipals: false                                          │
│   creationTime: 2022-08-05T22:01:29.757Z                                  │
│   featureSet: STANDARD                                                    │
│   lastUpdatedTime: 2022-08-05T22:01:29.757Z                               │
│   name: my-share                                                          │
│   owningAccountId: 840541460064                                           │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   status: ACTIVE                                                          │
│   tags:                                                                   │
│     - key: gc-created-by-provider                                         │
│       value: aws                                                          │
│     - key: gc-managed-by                                                  │
│       value: grucloud                                                     │
│     - key: gc-project-name                                                │
│       value: resource-share                                               │
│     - key: gc-stage                                                       │
│       value: dev                                                          │
│     - key: Name                                                           │
│       value: my-share                                                     │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────┬─────────────────────────────────────────────────────┤
│ RAM::ResourceShare │ my-share                                            │
└────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t RAM::ResourceShare&quot; executed in 5s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 RAM::ResourceShare from aws                                             │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-share                                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   allowExternalPrincipals: false                                          │
│   creationTime: 2022-08-05T22:01:29.757Z                                  │
│   featureSet: STANDARD                                                    │
│   lastUpdatedTime: 2022-08-05T22:01:29.757Z                               │
│   name: my-share                                                          │
│   owningAccountId: 840541460064                                           │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   status: ACTIVE                                                          │
│   tags:                                                                   │
│     - key: gc-created-by-provider                                         │
│       value: aws                                                          │
│     - key: gc-managed-by                                                  │
│       value: grucloud                                                     │
│     - key: gc-project-name                                                │
│       value: resource-share                                               │
│     - key: gc-stage                                                       │
│       value: dev                                                          │
│     - key: Name                                                           │
│       value: my-share                                                     │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────┬─────────────────────────────────────────────────────┤
│ RAM::ResourceShare │ my-share                                            │
└────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t RAM::ResourceShare" executed in 5s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
