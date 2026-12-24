// docs/Providers/AWS/resources/RAM/PrincipalAssociation.md
var frontmatter = {
	"id": "PrincipalAssociation",
	"title": "Principal Association"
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
var contentHtml = `<h1 id="principal-association">Principal Association</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ram/home?#Home:">RAM Principal Association</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PrincipalAssociation&quot;,
    group: &quot;RAM&quot;,
    properties: ({}) => ({
      external: false,
    }),
    dependencies: ({}) => ({
      resourceShare: &quot;ipam-org-share&quot;,
      organisation: &quot;fred@mail.com&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PrincipalAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">external</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceShare</span>: <span class="hljs-string">"ipam-org-share"</span>,
      <span class="hljs-attr">organisation</span>: <span class="hljs-string">"fred@mail.com"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ram/interfaces/associateresourcesharecommandinput.html">AssociateResourceShareCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./ResourceShare.md">RAM Resource Share</a></li>
<li><a href="../IAM/User.md">IAM User</a></li>
<li><a href="../IAM/Group.md">IAM Group</a></li>
<li><a href="../Organisations/Organisation.md">Organisations Organisation</a></li>
<li><a href="../Organisations/OrganisationalUnit.md">Organisations OrganisationalUnit</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t RAM::PrincipalAssociation
" style="position: relative;">gc l -t RAM::PrincipalAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 RAM::PrincipalAssociation from aws                                      │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-principal-assoc::my-share::548529576214                         │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   associatedEntity: 548529576214                                          │
│   associationType: PRINCIPAL                                              │
│   creationTime: 2022-08-05T22:01:31.840Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:33.319Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-principal-assoc::my-share::arn:aws:organizations::840541460064… │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   associatedEntity: arn:aws:organizations::840541460064:organization/o-x… │
│   associationType: PRINCIPAL                                              │
│   creationTime: 2022-08-05T22:01:31.799Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:33.236Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────────────┬──────────────────────────────────────────────┤
│ RAM::PrincipalAssociation │ ram-principal-assoc::my-share::548529576214  │
│                           │ ram-principal-assoc::my-share::arn:aws:orga… │
└───────────────────────────┴──────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t RAM::PrincipalAssociation&quot; executed in 4s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 RAM::PrincipalAssociation from aws                                      │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-principal-assoc::my-share::548529576214                         │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   associatedEntity: 548529576214                                          │
│   associationType: PRINCIPAL                                              │
│   creationTime: 2022-08-05T22:01:31.840Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:33.319Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-principal-assoc::my-share::arn:aws:organizations::840541460064… │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   associatedEntity: arn:aws:organizations::840541460064:organization/o-x… │
│   associationType: PRINCIPAL                                              │
│   creationTime: 2022-08-05T22:01:31.799Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:33.236Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────────────┬──────────────────────────────────────────────┤
│ RAM::PrincipalAssociation │ ram-principal-assoc::my-share::548529576214  │
│                           │ ram-principal-assoc::my-share::arn:aws:orga… │
└───────────────────────────┴──────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t RAM::PrincipalAssociation" executed in 4s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
